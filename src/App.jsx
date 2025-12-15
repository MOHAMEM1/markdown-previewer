import { useState } from 'react';
import { marked } from 'marked'; // استيراد المكتبة التي تحول النصوص
import './App.css';

// خيارات تجعل النزول للسطر يعمل عند الضغط على Enter
marked.setOptions({
  breaks: true,
});

// النص الافتراضي الذي يجب أن يظهر عند التحميل (مطلوب لنجاح الاختبار رقم 5)
const defaultMarkdown = `
# Welcome to my React Markdown Previewer!

## This is a sub-heading...
### And here's some other cool stuff:

Heres some code, \`<div></div>\`, between 2 backticks.

\`\`\`
// this is multi-line code:

function anotherExample(firstLine, lastLine) {
  if (firstLine == '\`\`\`' && lastLine == '\`\`\`') {
    return multiLineCode;
  }
}
\`\`\`

You can also make text **bold**... whoa!
Or _italic_.
Or... wait for it... **_both!_**
And feel free to go crazy ~~crossing stuff out~~.

There's also [links](https://www.freecodecamp.org), and
> Block Quotes!

And if you want to get really crazy, even tables:

Wild Header | Crazy Header | Another Header?
------------ | ------------- | -------------
Your content can | be here, and it | can be here....
And here. | Okay. | I think we get it.

- And of course there are lists.
  - Some are bulleted.
     - With different indentation levels.
        - That look like this.


1. And there are numbered lists too.
1. Use just 1s if you want!
1. And last but not least, let's not forget embedded images:

![freeCodeCamp Logo](https://cdn.freecodecamp.org/testable-projects-fcc/images/fcc_secondary.svg)
`;

function App() {
  const [text, setText] = useState(defaultMarkdown);

  // دالة تحديث النص عند الكتابة
  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="App">
      <h1 className="title">Markdown Previewer</h1>
      
      <div className="container">
        
        {/* منطقة الكتابة (Editor) */}
        <div className="editor-wrap">
          <div className="toolbar">Editor</div>
          <textarea
            id="editor"
            value={text}
            onChange={handleChange}
          ></textarea>
        </div>

        {/* منطقة العرض (Preview) */}
        <div className="preview-wrap">
          <div className="toolbar">Preview</div>
          <div
            id="preview"
            dangerouslySetInnerHTML={{
              __html: marked(text), // تحويل نص الماركداون إلى HTML
            }}
          ></div>
        </div>

      </div>
    </div>
  );
}

export default App;
