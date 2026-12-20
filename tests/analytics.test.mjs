// node --experimental-strip-types --test tests/analytics.test.mjs
// Only synthetic events. No external scripts load and no enquiry is transmitted.
import test from "node:test";
import assert from "node:assert/strict";
import { initAnalytics } from "../src/scripts/analytics.ts";

const host = "amrubbishclearance.co.uk";
const measurement = "G-7CE36M4HN4";
const choice = "am.analytics.v1";

class Target {
  listeners = {};
  dataset = {};
  attrs = {};
  focus() {}
  setAttribute(k,v) { this.attrs[k] = v; }
  getBoundingClientRect() { return { top: 1000 }; }
  addEventListener(k,fn) { this.listeners[k] = fn; }
  dispatch(k,data = {}) { this.listeners[k]?.(data); }
}
class Form { id = "quote-form"; }
class Link {
  constructor(href, place) { this.url = new URL(href); this.place = place; }
  get protocol() { return this.url.protocol; }
  get hostname() { return this.url.hostname; }
  closest(selector) { return selector === "a[href]" || selector === this.place ? this : null; }
}
function storage() {
  const entries = new Map();
  return { getItem: k=>entries.get(k) ?? null, setItem:(k,v)=>entries.set(k,v), removeItem:k=>entries.delete(k) };
}

function browser() {
  const local = storage(), session = storage();
  return function visit(path = "/", hostname = host) {
    const panel = new Target(), settings = new Target(), window = new Target(), document = new Target();
    const no = new Target(), yes = new Target(), scripts = [], deleted = [];
    no.dataset.choice = "no";
    yes.dataset.choice = "yes";
    panel.querySelectorAll = () => [no,yes];
    panel.querySelector = () => no;
    document.head = {appendChild: script=>scripts.push(script.src)};
    document.createElement = () => ({});
    document.referrer = "https://example.org/customer/?email=never-send";
    document.querySelector = s => ({
      "#analytics-choice":panel, "#cookie-settings":settings,
      'link[rel="canonical"]': {href:"https://" + host + path}
    }[s]);
    Object.defineProperty(document,"cookie",{
      get:()=>"_ga=old; _ga_7CE36M4HN4=old; unrelated=keep",
      set:v=>deleted.push(v)
    });
    Object.assign(globalThis, {window, document, innerHeight:800, Element:Link,
      HTMLFormElement:Form, location:new URL("https://" + hostname + path + "?personal=never-send"),
      localStorage:local, sessionStorage:session});
    initAnalytics();
    const calls = ()=> (window.dataLayer || []).map(args=>Array.from(args));
  // Count the automatic page view on configuration as well as explicitly queued events.
  const events = ()=>calls().flatMap(c=>c[0]==="config" ? ["page_view"] : c[0]==="event" ? [c[1]] : []);
    return {window, panel, settings, scripts, deleted, local, session, calls, events,
      accept:()=>yes.dispatch("click"), reject:()=>no.dispatch("click"),
      click:(href,place="main")=>document.dispatch("click",{target:new Link(href,place)}),
      submit:(cancel=false)=>document.dispatch("submit",{target:new Form(),defaultPrevented:cancel})};
  };
}

test("no tag or contact tracking until opt-in, including after refusal",()=>{
  const visit=browser(), p=visit();
  assert.equal(p.panel.hidden,false);
  p.click("tel:123");p.submit();p.reject();
  assert.deepEqual(p.scripts,[]); assert.deepEqual(p.calls(),[]);
  const next=visit("/contact");
  assert.equal(next.panel.hidden,true);assert.deepEqual(next.scripts,[]);
  next.settings.dispatch("click"); assert.equal(next.panel.hidden,false);
});
test("one page view, correct property, ad features off, no preview traffic",()=>{
  const visit=browser(), p=visit("/contact");
  p.accept();p.accept();
  assert.deepEqual(p.scripts,["https://www.googletagmanager.com/gtag/js?id="+measurement]);
  assert.deepEqual(p.events(),["page_view"]);
  const [consent,,settings,config]=p.calls();
  assert.equal(consent[2].ad_storage,"denied");
  assert.equal(config[1],measurement);
  assert.equal(settings[0],"set");
  assert.equal(settings[1].allow_google_signals,false);
  assert.equal(settings[1].allow_ad_personalization_signals,false);
  assert.equal(settings[1].page_location,"https://"+host+"/contact");
  assert.equal(settings[1].page_referrer,"https://example.org/");
  assert.deepEqual(config,["config",measurement]);
  assert.equal(p.calls().filter(c=>c[0]==="event" && c[1]==="page_view").length,0);
  p.reject();p.accept();
  assert.equal(p.calls().filter(c=>c[0]==="config").length,1);
  assert.deepEqual(p.events(),["page_view"]);
  assert.deepEqual(visit("/contact","am-rubbish-clearance.pages.dev").scripts,[]);
  assert.deepEqual(visit("/prices").events(),["page_view"]);
});
test("logs only the contact type and position, no query strings or contact details",()=>{
  const p=browser()("/contact");p.accept();
  p.click("tel:never-send","header"); p.click("mailto:never-send@example.com","footer");
  p.click("https://wa.me/never-send?text=private"); p.click("https://example.org/ignore");
  assert.deepEqual(p.events(),["page_view","phone_click","email_click","whatsapp_click"]);
  assert.equal(p.calls().find(c=>c[1]==="phone_click")[2].link_position,"header");
  assert.doesNotMatch(JSON.stringify(p.calls()),/never-send|private|customer|personal=/);
});
test("quote confirmation counts once, never on submit, refresh or direct entry",()=>{
  const visit=browser(), p=visit("/contact");p.accept();p.submit();
  assert.deepEqual(p.events(),["page_view"]);
  assert.deepEqual(visit("/thank-you").events(),["page_view","generate_lead"]);
  assert.deepEqual(visit("/thank-you").events(),["page_view"]);
  assert.deepEqual(visit("/thank-you").events(),["page_view"]);
});
test("cancelled, unrelated, expired or unconsented requests produce no leads",()=>{
  const visit=browser(), p=visit("/contact");p.accept();p.submit(true);
  assert.deepEqual(visit("/thank-you").events(),["page_view"]);
  visit("/contact").submit();visit("/prices");
  assert.deepEqual(visit("/thank-you").events(),["page_view"]);
  p.session.setItem("am.quote.pending",String(Date.now()-16*60*1000));
  assert.deepEqual(visit("/thank-you").events(),["page_view"]);
  const other=visit("/contact"); other.reject();other.submit();
  const end=visit("/thank-you");end.accept();assert.deepEqual(end.events(),["page_view"]);
});
test("withdrawal stops collection, removes only GA cookies and cancels pending leads",()=>{
  const visit=browser(), p=visit("/contact");p.accept();p.submit();p.reject();
  p.click("tel:123");
  assert.equal(p.window["ga-disable-"+measurement],true);
  assert.deepEqual(p.events(),["page_view"]);
  assert.equal(p.deleted.length,4);
  assert.ok(p.deleted.every(c=>c.startsWith("_ga") && c.includes("Max-Age=0")));
  assert.equal(p.session.getItem("am.quote.pending"),null);
  assert.deepEqual(visit("/prices").scripts,[]);
});
test("expiry, malformed choice and cross-tab revocation fail closed",()=>{
  const visit=browser(), p=visit();p.accept();
  p.local.setItem(choice,JSON.stringify({value:"yes",until:1}));
  p.window.dispatch("storage",{key:choice});p.click("tel:123");
  assert.deepEqual(p.events(),["page_view"]);
  p.local.setItem(choice,"broken");assert.deepEqual(visit().scripts,[]);
});
test("blocked browser storage does not break the consent controls",()=>{
  const p=browser()();
  globalThis.localStorage={getItem(){throw new Error()},setItem(){throw new Error()}};
  globalThis.sessionStorage={removeItem(){throw new Error()},setItem(){throw new Error()}};
  p.accept();p.submit();p.reject();p.click("tel:555");
  assert.deepEqual(p.events(),["page_view"]);
});
