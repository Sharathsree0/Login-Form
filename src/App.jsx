import { useState } from "react"
import './App.css'
function App() {
  const initialvalue = { UserName: "", EmailId: "", Password: "" }
  const [values, setvalues] = useState(initialvalue)
  let passeror = ""
  let pass=""
  let em1 = ""
  let em2 = ""
  if (values.Password.length===0){pass="password should be written"} if (values.Password.length > 0 && values.Password.length < 8){passeror = "Password should be > 8 characters"};
  if (values.EmailId.length === 0) {em1 = "Email should be written"} else if (!values.EmailId.includes("@") || !values.EmailId.includes(".")){em2 = "It should contain @ and ."  };
  function setform(e) { e.preventDefault();setvalues(initialvalue)}
  function handleChange(e) { const { name, value } = e.target; setvalues({ ...values, [name]: value }) }
  return (
    <div className="main">
      <form onSubmit={setform}>
        <h1>Login Form</h1>
        <div className="ui divider"></div>
        <div className="ui form">
          <div><label>UserName</label><br /><input type="text" name="UserName" placeholder="Enter Name" value={values.UserName} onChange={handleChange} /></div>
          <div><label>EmailId</label><br /><input type="text" name="EmailId" placeholder="Enter Email" value={values.EmailId} onChange={handleChange} /></div>
          {em1 && <p>{em1}</p>}{em2 && <p>{em2}</p>}
          <div><label>Password</label><br /><input type="password" name="Password" placeholder="Enter Password" value={values.Password} onChange={handleChange} /></div>
          {pass}{passeror && <p>{passeror}</p>}
          <div ><button className="sub" type="submit">Submit</button></div>
        </div>
      </form>
    </div>
  );
}

export default App;
