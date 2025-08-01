import { useState } from 'react';
import validator from 'validator';
import Strong from './Strong';
import Weak from './Weak';
function Component1() {
  
   const [feedback, setFeedback] = useState(null);
    const [text, setText] = useState('');
    const validate = (value) => {
        setText(value);

        if (validator.isStrongPassword(value, {
            minLength: 8, minLowercase: 1,
            minUppercase: 1, minNumbers: 1, minSymbols: 1
        })) {
            setFeedback(<Strong />);
        } else {
            setFeedback(<Weak />);
        }
    }
    return (
        <div>
            <span>Enter the password: </span>
            <input   onChange={(e) => validate(e.target.value)} type="text" ></input>
            
            <div>{feedback}</div>
        </div>
    );
} export default Component1;
