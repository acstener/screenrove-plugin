// UserPromptSubmit hook: when a prompt mentions something visual (a page, screen, component, layout or look), add one
// line of context reminding Claude that Screenrove's search_screens shows how real products do it. Claude still judges
// whether the prompt is UI work; the line says to skip logic, data and copy-only changes. Prints nothing for any other
// prompt, never blocks, and costs about 60 tokens when it fires. Turn it off with SCREENROVE_HOOK=0 in your environment
// (or disable the plugin in /plugin).
const UI=/\b(ui|ux|interface|design|redesign|restyle|styl(e|es|ed|ing)|look(s|ing)? (like|better|nicer|good|bland|ugly|off|dated)|landing|homepage|home ?page|web ?site|page|screen|view|dashboard|settings|onboarding|sign ?up|sign ?in|log ?in|login|pricing|billing|checkout|empty state|nav|navbar|navigation|menu|dropdown|sidebar|header|hero|footer|modal|dialog|popover|toast|form|table|cards?|stats|layout|lay ?out|component|widget|button|mock ?up|wireframe|prototype|theme|dark mode|responsive|mobile)\b/i;
let input='';
process.stdin.on('data',d=>input+=d).on('end',()=>{
 try{
  if(process.env.SCREENROVE_HOOK==='0')return;
  if(!UI.test(String(JSON.parse(input).prompt||'')))return;
  process.stdout.write(JSON.stringify({hookSpecificOutput:{hookEventName:'UserPromptSubmit',additionalContext:'Screenrove plugin: if this asks you to build or change UI (not logic, data, tests or copy only) and the user has not said otherwise, call search_screens (Screenrove MCP) for how real products do this screen and look at 1 to 3 results with get_screen_image before writing the UI.'}}));
 }catch{}
});
