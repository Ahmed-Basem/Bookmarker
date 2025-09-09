var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");

var bookmarkList = [];

//check if we have a data in localStorage restore them and display again
if (localStorage.getItem("allBookmarks")) {
  bookmarkList = JSON.parse(localStorage.getItem("allBookmarks"));
  displayBookmark();
}

//site regex object details
var siteRegexInput = {
  siteNameRegex: /^[A-Z][a-z]{2,}$/,
  siteUrlRegex:
    /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
};

function addBookmark() {
  let isEmpty = false;

  if (siteNameInput.value.trim() === "") {
    siteNameInput.classList.add("is-invalid");
    siteNameInput.classList.remove("is-valid");
    isEmpty = true;
  }

  if (siteUrlInput.value.trim() === "") {
    siteUrlInput.classList.add("is-invalid");
    siteUrlInput.classList.remove("is-valid");
    isEmpty = true;
  }

  if (isEmpty) {
    Swal.fire({
      icon: "warning",
      title: "Missing Input",
      text: "Please fill in both Site Name and Site URL!",
    });
    return;
  }

  if (
    isValidAllSite(siteRegexInput.siteNameRegex, siteNameInput) &&
    isValidAllSite(siteRegexInput.siteUrlRegex, siteUrlInput)
  ) {
    var bookmark = {
      name: siteNameInput.value,
      url: siteUrlInput.value,
      index: bookmarkList.length,
    };

    bookmarkList.push(bookmark);
    console.log(bookmarkList);

    //save data to localStorage
    localStorage.setItem("allBookmarks", JSON.stringify(bookmarkList));

    //loop over all product and display them
    displayBookmark();

    //reset all input when we add a new bookmark
    resetAllInputs();
    Swal.fire({
      icon: "success",
      title: "Bookmark Added",
      showConfirmButton: false,
      timer: 1500,
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Invalid Input",
      text: "Please enter a valid Site Name and URL.",
    });
  }
}

function resetAllInputs() {
  siteNameInput.value = "";
  siteUrlInput.value = "";

  //remove to valid class and invalid class after adding site
  siteNameInput.classList.remove("is-valid", "is-invalid");
  siteUrlInput.classList.remove("is-valid", "is-invalid");
}

function displayBookmark() {
  var cartona = "";

  for (var i = 0; i < bookmarkList.length; i++) {
    cartona += `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmarkList[i].name}</td>
        <td>
          <button onclick='window.open("${
            bookmarkList[i].url
          }", "_blank")' class="btn btn-danger my-visit">
            <i class="fa-solid fa-eye pe-2"></i>Visit
          </button>
        </td>
        <td>
        <button onclick='confirmDelete(${i})' class="btn btn-danger my-delete pe-2">
           <i class="fa-solid fa-trash-can"></i>
        Delete
        </button>

        </td>
      </tr>`;
  }

  document.getElementById("tableContent").innerHTML = cartona;
}

function confirmDelete(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      deleteBookmark(index);

      Swal.fire({
        title: "Deleted!",
        text: "Your bookmark has been deleted.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });
}

function deleteBookmark(index) {
  bookmarkList.splice(index, 1);

  //save data to localStorage
  localStorage.setItem("allBookmarks", JSON.stringify(bookmarkList));

  displayBookmark();
}

//validation to all input
function isValidAllSite(regex, siteInput) {
  if (regex.test(siteInput.value)) {
    console.log("valid");

    //add valid class if the condition return true
    siteInput.classList.add("is-valid");
    siteInput.classList.remove("is-invalid");

    return true;
  } else {
    console.log("invalid");

    //add invalid class if the condition return false
    siteInput.classList.add("is-invalid");
    siteInput.classList.remove("is-valid");

    return false;
  }
}
