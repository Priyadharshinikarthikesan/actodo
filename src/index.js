import ReactDOM from 'react-dom/client';

const root = ReactDOM.createRoot(document.getElementById('root'));

function Todo() {
  return (
    <div style={{backgroundColor:"black", height:"300"}}>
      <div style={{ padding:"10", border:"white",backgroundColor:"white"}}>
      <h2>Hello john!</h2>
      <p>help you manage  your activities :)</p><br></br>
      <div style={{display:'flex', gap:10}}>
      <div style={{backgroundColor:'blueviolet', width:180 ,height:80, textAlign:'center',borderRadius:5}} >
        <p>23"</p>
        <p>chennai</p>
      </div>
      <div style={{backgroundColor:'brown', width:220 ,height:80, textAlign:'center',borderRadius:5}} >
        <p>20 December</p>
        <p>14:02:34</p>
      </div>
      <div style={{backgroundColor:'orange', width:200 ,height:80, textAlign:'center',borderRadius:5}} >
        <p>Built Using</p>
        <p>React</p>
      </div>
      </div>

      <div style={{display:'flex',gap:20,marginTop:20}}>
      <div>
        <h2>Manage Activities</h2>
        <input type='text' placeholder='Next Activity?' style={{padding:5}}></input>
        <button style={{backgroundColor:'black', color:'white',padding:5}}>Add</button>
      </div>
      <div style={{backgroundColor:'oklch(70.7% 0.165 254.624)', width:400, height:100,borderRadius:7,}}>
        <h2 style={{fontWeight:'bolder',marginLeft:5}}>Today's Activity</h2>
        <p style={{marginLeft:5}}>1.Go for a Walk</p>
      </div>
      </div>
      </div>
    </div>
  )
}



root.render(
  <Todo></Todo>
);
