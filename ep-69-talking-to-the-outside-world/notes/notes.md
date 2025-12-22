
When a user clicks the button, an API call is made to get a random dog image and display it on the page. This simple flow hides several important JavaScript concepts: network requests, JSON parsing, object conversion, and HTTP status handling.

---------------------------------------

1. DOM + Event Trigger

    const image = document.querySelector("img");
    const button = document.querySelector("button");

    button.addEventListener("click", () => {
      // API call happens here
    });

When the user clicks the button:
• JavaScript runs the `fetch()` request
• The result updates the `<img>` tag dynamically
• This is pure browser-side behavior (no React/Redux involved)

---------------------------------------

2. What `fetch()` Actually Returns

    fetch("https://dog.ceo/api/breeds/image/random")

Important:
JavaScript does NOT receive objects from an API.
It receives a **string in JSON format**.

That’s why this is required:

    response.json()

Internally, this runs:

    JSON.parse(rawString)

So:

    .then((response) => response.json())

Converts:
JSON String → Real JavaScript Object

Only after that can you access:

    json.message

---------------------------------------

3. Using the Parsed Response

    .then((json) => {
      console.log(json);
      image.src = json.message;
    });

At this point:
• `json` is a real JS object
• `json.message` contains the image URL
• Image on UI is updated

This is exactly how frontend apps consume APIs.

---------------------------------------

4. If You Want the RAW JSON Back

    const rawData = JSON.stringify(json);

This does the reverse:

JS Object → JSON String

Use this when:
• Sending data to servers
• Saving to files
• Transmitting over network

---------------------------------------

5. JSON vs JavaScript Object (CRITICAL Difference)

This is a JavaScript Object:

    {
      title: 'delectus aut autem',
      completed: false
    }

But this is VALID JSON:

    {
      "title": "delectus aut autem",
      "completed": false
    }

Strict JSON rules:
• Keys must be in DOUBLE QUOTES
• Strings must be DOUBLE QUOTES
• No trailing commas
• No functions allowed

JavaScript objects are more flexible — JSON is strict text format.

---------------------------------------

6. Browser Network Tab (Hidden Gold)

In DevTools → Network tab, you can see:

• Initiator → Which script triggered the request
• Status → 200, 201, 403, 404 etc
• Headers → Content-Type: application/json
• Preview / Response → Actual JSON sent by server

This is very important for real-world debugging.

---------------------------------------

7. POST Request Example

    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      body: JSON.stringify({
        title: 'foo',
        body: 'bar',
        userId: 1,
      }),
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
    })

Key points:
• `body` must be JSON string
• Content-Type tells server: JSON is coming
• Status `201` = Resource created successfully

---------------------------------------

8. Complete Mental Model (Interview Summary)

Frontend API lifecycle:

1. Fetch sends request to server
2. Server returns JSON string + status code
3. `response.json()` → JSON.parse()
4. Data becomes JavaScript Object
5. You use that object in UI
6. Optional: JSON.stringify() for sending back

Final line:

Fetch gives you text (JSON).  
`response.json()` converts it to an object.  
Reducers & UI work ONLY with real objects, not raw JSON.

