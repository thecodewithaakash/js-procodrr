import { useMemo, useRef, useState } from "react";

function fetchResult(query) {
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
        data.filter((item) =>
          item.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
        ),
      );
    }, 500);
  });
}

function debounceSearch(func, outputFunc, wait) {
  let timerId;

  return (...args) => {
    console.log("called API");
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      func(...args).then((res) => {
        outputFunc(res);
      });
    }, wait);
  };
}

const CacheSearch = () => {
  const [value, setValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState([]);
  const cacheRef = useRef(new Map());

  const handleOutput = (result) => {
    setIsLoading(isLoading);
    setOutput(result);
    // if (output) localStorage.setItem("output", JSON.stringify([...result]));
  };

  const apiCall = useMemo(
    () => debounceSearch(fetchResult, handleOutput, 1000),
    [],
  );

//   const res = JSON.parse(localStorage.getItem("output")) || [];

  const handleChange = (e) => {
    let newValue = e.target.value;
    setIsLoading(!isLoading);
    setValue(newValue);
    apiCall(newValue)

    // const filteredResponse = res.filter((item) =>
    //   item.toLocaleLowerCase().includes(newValue.toLocaleLowerCase()),
    // );

    // if (filteredResponse.length > 0) {
    //   handleOutput(filteredResponse);
    // } else {
    //   apiCall(newValue);
    // }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={value}
        onChange={handleChange}
      />
      <div>
        {isLoading ? (
          <h1>Loading...</h1>
        ) : output.length > 0 ? (
          output.map((item, key) => <p key={key}>{item}</p>)
        ) : (
          <p>No Result Found!</p>
        )}
      </div>
    </div>
  );
};

export default CacheSearch;
