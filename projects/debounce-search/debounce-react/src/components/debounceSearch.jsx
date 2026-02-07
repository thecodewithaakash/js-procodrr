import { useMemo, useState } from "react";
import "./App.css";


/* 
below : Global mutable variable (isRetured)
You’re using a global let isRetured = false;. This breaks React’s predictable state flow and can cause race conditions.
 Debounce timing + async promises means this flag may not reflect the actual state you expect
 */
let isReturned = false;


function fetchResults(query) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = [
        "apple",
        "banana",
        "orange",
        "grapes",
        "pineapple",
        "apricot",
        "avocado",
      ];
      resolve(
        data.filter((item) => item.toLowerCase().includes(query.toLowerCase())),
      );
    }, 500);
  });
}

function debounceSearch(fn, outputFunc, wait) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn(...args).then((res) => {
        outputFunc(res);
        // isReturned = true; 
      });
    }, wait);
  };
}

function App() {
  const [value, setValue] = useState("");
  const [output, setOutput] = useState([]);
  const [isloading, setIsLoading] = useState(false);

  function outputFunc(res) {
    // not better way to this ->  read at the TOP - where this variabel defined.
      // if(isReturned){
      //     setOutput(res);
      // }

        setIsLoading(isloading)
        setOutput(res);
  }

  const apiCall = useMemo(() => debounceSearch(fetchResults, outputFunc, 1000),[]);

  const handleChange = (e) => {
    //  setValue(e.target.value);
    //  setIsLoading(!isloading);
    // apiCall(value);
    /* 
    -  the above code is not working because value here is still the old state because React state updates are asynchronous. 
    So the debounced function always receives the previous input, not the latest one. That makes it look like debounce isn’t working.
    // but it will still work sometime but below code is much better than above.
    */
   
    let newValue = e.target.value;
    setValue(newValue);
    setIsLoading(!isloading);
    apiCall(newValue)
  };

  if (output.length > 0){
     console.log(output);
  }

  return (
    <div>
      <input
        type="text"
        placeholder="search fruits...."
        value={value}
        onChange={handleChange}
      />
      <div className="output">
        {/* {output.length > 0 ? (
          output.map((item, key) => <p key={key}>{item}</p>)
        ) : isloading ? (
          <h1>Loading</h1>
        ) : (
          <p>No Result found!</p>
        )} */}

        {/* better way */}
         {
        isloading ? <h1>Loading...</h1> : output.length > 0 ? output.map((item,key) => <p key={key}>{item}</p>): <p>No Result Found!</p>
       }
      </div>
    </div>
  );
}

export default App;
