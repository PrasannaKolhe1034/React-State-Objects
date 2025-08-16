import React from 'react';
import ReactDOM from 'react-dom';
class Student extends React.Component(){
    constructor(props){
        super(props)
        this.state={
            name:"Prasanna",
            grade:"7",
            age:"12",
            fav_color:"Blue"
               
        };
    }
render(){
    return(
         <div>
         <h1>Student Details</h1>
         <p>My name is (this.props.name)</p>   
         <p>My grade is (this.props.grade)</p>
         <p>My age is (this.props.age)</p>
         <p>My favourite color  is (this.props.fav_color)</p>
         </div>
    );
    
}
}
ReactDOM.render(<Student />,document.getElementById('root'));

