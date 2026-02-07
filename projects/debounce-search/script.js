const input = document.getElementById("searchInput");
const searchResult = document.querySelector(".result");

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

// input.addEventListener("input", async (e) => {
//   // const res = await fetchResults(e.target.value).then((res) => res);

//   // setTimeout(() => {
//   //   const list = document.createElement("p");
//   //   res.forEach((element) => {
//   //     list.innerHTML = element;
//   //   });
//   //   searchResult.append(list);
//   // }, 3000);

// });

// Debouncing = “wait until silence”
// Debouncing ensures a function is executed only after a specified delay has passed since the last time the event was triggered.

function debounceSearch(func, wait) {
  let timerid;
  return (e) => {
    clearTimeout(timerid);
    timerid = setTimeout( () => {
        func(e.target.value).then((res) => {
        searchResult.innerHTML = res.join('<br/>')
       });
    }, wait);
  };
}

let debounceApiCall = debounceSearch(fetchResults, 2000);
input.addEventListener("input", debounceApiCall());


