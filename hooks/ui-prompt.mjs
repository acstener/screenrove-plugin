// UserPromptSubmit hook: when a prompt touches product design (a page, screen, component, flow, UX, pricing, onboarding
// emails, animation, a name or a logo), add one line of context reminding Claude that Screenrove shows how real products
// do it. Claude still judges whether it applies; the line says to skip logic, data and test work. Prints nothing for any
// other prompt, never blocks, and costs about 80 tokens when it fires. Turn it off with SCREENROVE_HOOK=0 in your
// environment (or disable the plugin in /plugin).
const UI=new RegExp('\\b('+[
 // screens, components and the look of them
 'ui','ux','interface','design','redesign','restyle','styl(e|es|ed|ing)','look(s|ing)? (like|better|nicer|good|bland|ugly|off|dated)',
 'landing','homepage','home ?page','web ?site','page','screen','view','dashboard','settings','sign ?up','sign ?in','log ?in','login',
 'nav','navbar','navigation','menu','dropdown','sidebar','header','hero','footer','modal','dialog','popover','toast','form','table',
 'cards?','stats','layout','lay ?out','component','widget','button','mock ?up','wireframe','prototype','theme','dark mode','responsive','mobile',
 // flows and UX
 'flows?','onboarding','first[- ]run','checkout','funnel','drop[- ]?off','activation','user journey','usability','empty state',
 // pricing and competitors
 'pricing','plans','tiers','(free )?trial','invit(e|es|ing) (teammates|people|users|members|a team)','billing','paywall','upgrade','competitors?',
 // emails
 'welcome emails?','onboarding emails?','emails? sequence','drip','trial (ending|ended|reminder|emails?)','lifecycle emails?','win[- ]?back',
 // motion and feel
 'animat(e|ion|ions|ed)','transitions?','micro[- ]?interactions?','hover','polish','feels? (flat|janky|static|nice|smooth|off)',
 // naming and brand
 'name (ideas?|for (my|our|the|a) (app|product|startup|company|tool))','naming','rename (my|our|the) (app|product|startup|company)','brand(ing)?','logo','app icon','wordmark',
].join('|')+')\\b','i');
let input='';
process.stdin.on('data',d=>input+=d).on('end',()=>{
 try{
  if(process.env.SCREENROVE_HOOK==='0')return;
  if(!UI.test(String(JSON.parse(input).prompt||'')))return;
  const prompt=String(JSON.parse(input).prompt||'');
  // The tool to start with for what the prompt is about; a screen search otherwise.
  const start=[
   [/\b(nam(e|es|ing)|rename|brand(ing)?|logo|app icon|wordmark)\b/i,'for a name, search_names and name_patterns (about 700 real product names, their patterns and domains); for a logo, search_logos'],
   [/\b(emails?|drip|trial|win[- ]?back|lifecycle)\b/i,'list_email_flows, get_email_flow and search_emails (real onboarding email sequences)'],
   [/\b(animat\w*|transitions?|micro[- ]?interactions?|hover|polish|feels?)\b/i,'suggest_polish, search_motion and get_motion (real animation specs)'],
   [/\b(pric\w*|plans|tiers|charge|competitors?)\b/i,'compare_pricing and search_screens (real pricing pages with capture dates)'],
  ].find(([re])=>re.test(prompt))?.[1]||'search_screens, then get_screen_image on 1 to 3 results';
  process.stdout.write(JSON.stringify({hookSpecificOutput:{hookEventName:'UserPromptSubmit',additionalContext:`Screenrove plugin: if this is UI, UX or product-design work (screens, flows, a UX review, pricing, onboarding emails, motion, naming, logos; not logic, data or tests) and the user has not said otherwise, check how real products do it with the Screenrove MCP before answering or writing code: ${start}.`}}));
 }catch{}
});
