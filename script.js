const button = document.getElementById("fetch-button");
const output = document.getElementById("output");
const error = document.getElementById("error");

// API 1: Fetch posts after 1 second
function PromiseAPI1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/posts")
        .then(response => {
          if (!response.ok) {
            throw new Error("Failed to fetch posts");
          }
          return response.json();
        })
        .then(data => {
          // Display Posts data
          let html = `
            <h2>Posts</h2>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Body</th>
                </tr>
              </thead>
              <tbody>
          `;

          data.posts.forEach(post => {
            html += `
              <tr>
                <td>${post.id}</td>
                <td>${post.title}</td>
                <td>${post.body}</td>
              </tr>
            `;
          });

          html += `
              </tbody>
            </table>
          `;

          output.innerHTML += html;

          // Resolve only after displaying the data
          resolve(true);
        })
        .catch(err => {
          reject(err);
        });
    }, 1000);
  });
}


// API 2: Fetch products after 2 seconds
function PromiseAPI2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/products")
        .then(response => {
          if (!response.ok) {
            throw new Error("Failed to fetch products");
          }
          return response.json();
        })
        .then(data => {
          // Display Products data
          let html = `
            <h2>Products</h2>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Price</th>
                  <th>Category</th>
                </tr>
              </thead>
              <tbody>
          `;

          data.products.forEach(product => {
            html += `
              <tr>
                <td>${product.id}</td>
                <td>${product.title}</td>
                <td>${product.price}</td>
                <td>${product.category}</td>
              </tr>
            `;
          });

          html += `
              </tbody>
            </table>
          `;

          output.innerHTML += html;

          // Resolve only after displaying the data
          resolve(true);
        })
        .catch(err => {
          reject(err);
        });
    }, 2000);
  });
}


// API 3: Fetch todos after 3 seconds
function PromiseAPI3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/todos")
        .then(response => {
          if (!response.ok) {
            throw new Error("Failed to fetch todos");
          }
          return response.json();
        })
        .then(data => {
          // Display Todos data
          let html = `
            <h2>Todos</h2>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Todo</th>
                  <th>Completed</th>
                  <th>User ID</th>
                </tr>
              </thead>
              <tbody>
          `;

          data.todos.forEach(todo => {
            html += `
              <tr>
                <td>${todo.id}</td>
                <td>${todo.todo}</td>
                <td>${todo.completed}</td>
                <td>${todo.userId}</td>
              </tr>
            `;
          });

          html += `
              </tbody>
            </table>
          `;

          output.innerHTML += html;

          // Resolve only after displaying the data
          resolve(true);
        })
        .catch(err => {
          reject(err);
        });
    }, 3000);
  });
}


// Start the promise chain when button is clicked
button.addEventListener("click", () => {
  output.innerHTML = "";
  error.innerHTML = "";

  PromiseAPI1()
    .then(result1 => {
      // Move to API 2 only if API 1 resolved successfully
      if (result1 === true) {
        return PromiseAPI2();
      }
    })
    .then(result2 => {
      // Move to API 3 only if API 2 resolved successfully
      if (result2 === true) {
        return PromiseAPI3();
      }
    })
    .then(result3 => {
      // All three APIs completed successfully
      if (result3 === true) {
        console.log("All APIs completed successfully");
      }
    })
    .catch(err => {
      error.innerHTML = err.message;
    });
});