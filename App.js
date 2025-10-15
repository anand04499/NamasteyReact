// Single html tag 
// const header = React.createElement("h1", {id:"heading"}, "Anand Choubey ") 
// Multiple html tag 
const header = React.createElement("div", {id:"header"}, [
    React.createElement("h1", {id:"heading1"}, "Anand Choubey "),
    React.createElement("h2", {id:"heading2"}, "Anand Choubey "),
    React.createElement("h3", {id:"heading3"}, "Anand Choubey "),
    React.createElement("h4", {id:"heading4"}, "Anand Choubey "),
])
const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(header)