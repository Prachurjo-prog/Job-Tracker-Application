<h1>(1). What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?</h1>

<h3>*.  getElementById:- Used to find a specific element using its unique ID. It is very fast and efficient.
         
         Ex:- document.getElementById("title");</h3>
         
<h3>*.  getElementsByClassName:- Used when you want to select multiple elements that share the same class name.</h3>

<h3>*.  querySelector: Similar to getElementById because it returns a single element. However, it is more flexible because you can use CSS selectors (like . for class or # for ID).
         
         Ex:- document.querySelector(".box");
              document.querySelector("#title");
                  
*.  querySelectorAll:- Used to select all elements that match a specific CSS selector at once.


<h1>(2).   How do you create and insert a new element into the DOM?</h1>
<h3>Step 1:-  At first Create a element.
         
        Ex:-  let div = document.createElement("div");
        
Step 2:- Add content to the element using innerText.

        Ex:- div.innerText = "Hello Prachurjo";
        
Step 3:-  Push it to the website. Use the appendChild method to add it to the body (or any other parent).

        Ex:- document.body.appendChild(div);
</h3>

<h1>(3).  What is Event Bubbling? And how does it work?</h1>

<h3>Bubbling means moving from the bottom to the top. When you click a button, the event triggers on the button first, then moves up to its parent div, then to the body, and finally to the document.</h3>


<h1>(4).   What is Event Delegation? Why is it useful?</h1>

<h3>Event Delegation is mainly used in large projects.

If there are many buttons in a project, normally you would need to add an event listener to each button.
This makes the code messy and harder to manage.

With Event Delegation, you can add just one event listener to the parent element and control all the buttons from there.

        Example:-  document.getElementById("parent").addEventListener("click", function(e) {
           if (e.target.tagName === "BUTTON") {
           console.log("Button clicked");
          }
         });

Event Delegation makes the code cleaner, easier, and more efficient.
</h3>

<h1>(5). What is the difference between preventDefault() and stopPropagation() methods?</h1>

<h3>*.   preventDefault():- When we submit a form,
                        then the browser automatically reloads the page,
                        which causes data loss.
                        So We use preventDefault() to stop this default browser behavior.

                        

*.   stopPropagation():- This is used to stop Event Bubbling.
                         It ensures that when you click a button,
                         the event does not trigger any listeners on the parent elements.
</h3>

