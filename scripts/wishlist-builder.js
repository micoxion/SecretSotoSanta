let selectZone, builderZone, wishlistSelect, builderTable;

let wishlists;

let currentWishlist;

let copyWishlistToClipboard = async function() {
    const type = "text/plain";
    const clipboardItemData = {
        [type]: JSON.stringify(currentWishlist),
    };
    const clipboardItem = new ClipboardItem(clipboardItemData);
    await navigator.clipboard.write([clipboardItem]);
}

let buildRemoveButton = function(tr, index) {
    let td = document.createElement("td");
    let button = document.createElement("input");
    button.type = "button";
    button.value = "Remove";
    button.title = "Deletes this row, if you want to undo this right now you will have to refresh the page. That will undo other changes too... I'll try and add an undo at some point maybe."
    button.onclick = () => {
        tr.remove();
        currentWishlist.wishlist.splice(index, 1);
        console.log(currentWishlist);
    }
    td.appendChild(button);
    tr.appendChild(td);
}

let buildRow = function(name, link, index) {
    let tr = document.createElement("tr");
    let td = document.createElement("td");
    let textarea = document.createElement("textarea");
    textarea.type = "text";
    td.appendChild(textarea);
    let tdLink = document.createElement("td");
    let textareaLink = document.createElement("textarea");
    textarea.type = "text";
    tdLink.appendChild(textareaLink);

    if (link) {
        textareaLink.value = link;
    }
    textarea.value = name;
    tr.appendChild(td);
    tr.appendChild(tdLink);
    textarea.onchange = () => {
        currentWishlist.wishlist[index].name = textarea.value;
    };
    textareaLink.onchange = () => {
        currentWishlist.wishlist[index].link = textareaLink.value;
    };
    buildRemoveButton(tr, index);
    return tr
}

let newWishlistItem = function() {
    currentWishlist.wishlist.push({name: ""});
    let tr = buildRow("", undefined, currentWishlist.wishlist.length - 1);
    let lastItem = builderTable.lastElementChild;
    builderTable.insertBefore(tr, lastItem);
}

let constructTable = function() {
    let index = wishlistSelect.value;
    let wishlist = wishlists[index];
    currentWishlist = wishlist;
    builderTable.replaceChildren();
    let tableHeaderRow = document.createElement("tr");
    builderTable.appendChild(tableHeaderRow);
    let thName = document.createElement("th");
    thName.innerText = "Display Name";
    let thLink = document.createElement("th");
    thLink.innerText = "Link (Optional)";
    tableHeaderRow.appendChild(thName);
    tableHeaderRow.appendChild(thLink);
    tableHeaderRow.appendChild(document.createElement("th"))
    console.log(wishlist.wishlist);
    wishlist.wishlist.forEach((item, index) => {
        console.log(item);
        tr = buildRow(item.name, item.link, index);
        builderTable.appendChild(tr);
    });
    tr = document.createElement("tr");
    td = document.createElement("td");
    let button = document.createElement("input");
    button.type = "button";
    button.value = "Add New";
    button.title = "Add a new wishlist item in this slot."
    button.onclick = newWishlistItem;
    tr.appendChild(td);
    tr.appendChild(document.createElement("td"))
    tr.appendChild(document.createElement("td"))
    td.appendChild(button);
    builderTable.appendChild(tr);
}

document.addEventListener("DOMContentLoaded", async function() {
    selectZone = document.getElementById("select-zone")
    builderZone = document.getElementById("builder-zone")
    wishlistSelect = document.getElementById("wishlist-select")
    builderTable = document.getElementById("builder-table")
    
    let fileResponse = await fetch("./assets/wishlists.json");
    wishlists = await fileResponse.json();
    wishlists = wishlists.wishlists

    for (const index in wishlists) {
        let wishlist = wishlists[index]
        let newOption = document.createElement("option");
        newOption.value = index;
        newOption.innerText = wishlist.name;
        wishlistSelect.appendChild(newOption);
        console.log(newOption);
    }

    wishlistSelect.addEventListener("change", constructTable);
    constructTable();

    let copyButton = document.getElementById("copy-button");
    copyButton.onclick = copyWishlistToClipboard;
});