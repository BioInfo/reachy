// Runs while the HTML is parsed, so a stored light theme applies before first
// paint. Default is always dark - user must explicitly choose light.
const SET_THEME = `try{if(localStorage.getItem("theme")==="light"){document.documentElement.classList.replace("dark","light")}}catch(e){}`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SET_THEME }} />;
}
