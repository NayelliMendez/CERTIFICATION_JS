function convertMarkdown() {
    let text = document.getElementById("markdown-input").value;

    // Headings
    text = text.replace(/^(\s*)###\s+(.*)$/gm, "<h3>$2</h3>");
    text = text.replace(/^(\s*)##\s+(.*)$/gm, "<h2>$2</h2>");
    text = text.replace(/^(\s*)#\s+(.*)$/gm, "<h1>$2</h1>");

    // Blockquotes
    text = text.replace(/^(\s*)>\s+(.*)$/gm, "<blockquote>$2</blockquote>");

    // Images 
    text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">');

    // Links 
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

    // Bold 
    text = text.replace(/(\*\*|__)(.*?)\1/g, "<strong>$2</strong>");

    // Italic 
    text = text.replace(/(\*|_)(.*?)\1/g, "<em>$2</em>");

    return text;
}

window.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("markdown-input");
    const htmlOutput = document.getElementById("html-output");
    const preview = document.getElementById("preview");

    input.addEventListener("input", function () {
        const html = convertMarkdown();

        htmlOutput.textContent = html;

        preview.innerHTML = html;
    });
});
