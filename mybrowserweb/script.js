function go() {
  let input = document.getElementById("url").value.trim();

  let url;

  if (input.includes(".") && !input.includes(" ")) {
    url = input.startsWith("http") ? input : "https://" + input;
  } else {
    url = "https://www.google.com/search?q=" + encodeURIComponent(input);
  }

  // create a real link element (most reliable method)
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";

  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}