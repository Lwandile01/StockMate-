let savedProducts = localStorage.getItem("stockMateProducts");

let products = savedProducts
  ? JSON.parse(savedProducts)
  : [
      {
        name: "Apples",
        price: 5,
        quantity: 5,
      },
      {
        name: "Bananas",
        price: 3,
        quantity: 30,
      },
      {
        name: "Oranges",
        price: 4,
        quantity: 20,
      },
      {
        name: "Mangoes",
        price: 6,
        quantity: 15,
      },
    ];

let savedSales = localStorage.getItem("stockMateSales");
let sales = savedSales ? JSON.parse(savedSales) : [];

let savedAdjustments = localStorage.getItem("stockMateAdjustments");

let adjustments = savedAdjustments ? JSON.parse(savedAdjustments) : [];

let savedRevenue = localStorage.getItem("stockMateRevenue");
let revenue = savedRevenue ? Number(savedRevenue) : 0;

//HTML elements
let productList = document.getElementById("productList");
let stockList = document.getElementById("stockList");
let salesList = document.getElementById("salesList");
let saleProduct = document.getElementById("saleProduct");
let productSearch = document.getElementById("productSearch");
let productForm = document.getElementById("productForm");
let totalProducts = document.getElementById("totalProducts");
let lowStockItems = document.getElementById("lowStockItems");
let totalRevenue = document.getElementById("totalRevenue");
let totalUnitsSold = document.getElementById("totalUnitsSold");
let bestSellingProduct = document.getElementById("bestSellingProduct");
let salesChart = document.getElementById("salesChart");
let chartTotalRevenue = document.getElementById("chartTotalRevenue");
let salesForm = document.getElementById("salesForm");
let totalSales = document.getElementById("totalSales");
let adjustmentProduct = document.getElementById("adjustmentProduct");
let adjustmentQuantityError = document.getElementById(
  "adjustmentQuantityError",
);
let stockAdjustmentForm = document.getElementById("stockAdjustmentForm");
let adjustmentHistoryList = document.getElementById("adjustmentHistoryList");
let exportType = document.getElementById("exportType");
let exportBtn = document.getElementById("exportBtn");
let exportError = document.getElementById("exportError");
let exportConfirmModal = document.getElementById("exportConfirmModal");
let exportConfirmMessage = document.getElementById("exportConfirmMessage");
let cancelExportBtn = document.getElementById("cancelExportBtn");
let confirmExportBtn = document.getElementById("confirmExportBtn");
let clearSalesBtn = document.getElementById("clearSalesBtn");
let clearAdjustmentsBtn = document.getElementById("clearAdjustmentsBtn");
let notification = document.getElementById("notification");
let lowStockNotification = document.getElementById("lowStockNotification");
let lowStockMessage = document.getElementById("lowStockMessage");

let notificationTimeout;
let dismissedLowStockProducts = JSON.parse(
  localStorage.getItem("stockMateDismissedAlerts") || "[]",
);

// Edit Product Modal Elements
let editProductModal = document.getElementById("editProductModal");
let editProductForm = document.getElementById("editProductForm");
let editProductNameInput = document.getElementById("editProductName");
let editProductPriceInput = document.getElementById("editProductPrice");
let editProductQuantityInput = document.getElementById("editProductQuantity");
let cancelEditBtn = document.getElementById("cancelEditBtn");
// Track edited product
let editingProductName = "";

// Delete Product Modal Elements
let deleteProductModal = document.getElementById("deleteProductModal");
let deleteProductMessage = document.getElementById("deleteProductMessage");
let cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
let confirmDeleteBtn = document.getElementById("confirmDeleteBtn");

// Track product being deleted
let deletingProductName = "";

// Cannot Delete Product Warning Modal Elements
let cannotDeleteModal = document.getElementById("cannotDeleteModal");
let closeCannotDeleteBtn = document.getElementById("closeCannotDeleteBtn");

// Clear Sales History Modal Elements
let clearSalesModal = document.getElementById("clearSalesModal");
let cancelClearSalesBtn = document.getElementById("cancelClearSalesBtn");
let confirmClearSalesBtn = document.getElementById("confirmClearSalesBtn");

// Clear Stock Adjustment History Modal Elements
let clearAdjustmentsModal = document.getElementById("clearAdjustmentsModal");
let cancelClearAdjustmentsBtn = document.getElementById(
  "cancelClearAdjustmentsBtn",
);
let confirmClearAdjustmentsBtn = document.getElementById(
  "confirmClearAdjustmentsBtn",
);
// Insufficient Stock Modal Elements
let insufficientStockModal = document.getElementById("insufficientStockModal");
let closeInsufficientStockBtn = document.getElementById(
  "closeInsufficientStockBtn",
);
// Profile Elements
let profileForm = document.getElementById("profileForm");
let businessName = document.getElementById("businessName");
let ownerName = document.getElementById("ownerName");
let businessPhone = document.getElementById("businessPhone");
let businessEmail = document.getElementById("businessEmail");
let profileModal = document.getElementById("profileModal");
let cancelProfileBtn = document.getElementById("cancelProfileBtn");

// Settings Elements
let settingsModal = document.getElementById("settingsModal");
let closeSettingsBtn = document.getElementById("closeSettingsBtn");
// Inventory Settings Elements
let lowStockThreshold = document.getElementById("lowStockThreshold");
let thresholdError = document.getElementById("thresholdError");
let lowStockNotifications = document.getElementById("lowStockNotifications");
let themeSelect = document.getElementById("themeSelect");
let backupDataBtn = document.getElementById("backupDataBtn");
let restoreDataBtn = document.getElementById("restoreDataBtn");
let restoreDataInput = document.getElementById("restoreDataInput");
let clearAllDataBtn = document.getElementById("clearAllDataBtn");
// Data Management Confirmation Modals
let restoreDataModal = document.getElementById("restoreDataModal");
let cancelRestoreBtn = document.getElementById("cancelRestoreBtn");
let confirmRestoreBtn = document.getElementById("confirmRestoreBtn");
let selectedBackupFile = null;

let clearAllDataModal = document.getElementById("clearAllDataModal");
let cancelClearAllBtn = document.getElementById("cancelClearAllBtn");
let confirmClearAllBtn = document.getElementById("confirmClearAllBtn");
let backupDataModal = document.getElementById("backupDataModal");
let cancelBackupBtn = document.getElementById("cancelBackupBtn");
let confirmBackupBtn = document.getElementById("confirmBackupBtn");
let saveSettingsBtn = document.getElementById("saveSettingsBtn");
// Load Saved Inventory Settings
let savedSettings = JSON.parse(localStorage.getItem("stockMateSettings"));

if (savedSettings) {
  lowStockThreshold.value = savedSettings.lowStockThreshold ?? 5;
  lowStockNotifications.checked = savedSettings.lowStockNotifications ?? true;
  themeSelect.value = savedSettings.theme ?? "light";
}
applyTheme(themeSelect.value);

// Save application data
function saveData() {
  localStorage.setItem("stockMateProducts", JSON.stringify(products));
  localStorage.setItem("stockMateSales", JSON.stringify(sales));
  localStorage.setItem("stockMateRevenue", JSON.stringify(revenue));
  localStorage.setItem("stockMateAdjustments", JSON.stringify(adjustments));
}

// Display products
function displayProducts() {
  productList.innerHTML = "";

  let searchTerm = productSearch.value.toLowerCase();

  let filteredProducts = products.filter(
    /**
     * @param {{name: string, price: number, quantity: number}} product
     */
    function (product) {
      return product.name.toLowerCase().includes(searchTerm);
    },
  );
  if (filteredProducts.length === 0) {
    productList.innerHTML = `
    <tr>
      <td colspan="4">No products found.</td>
    </tr>
  `;
    return;
  }

  for (let i = 0; i < filteredProducts.length; i++) {
    let product = filteredProducts[i];

    productList.innerHTML += `
      <tr>
        <td>${product.name}</td>
        <td>R${product.price}</td>
        <td>${product.quantity}</td>
        <td>
          <button class="edit-button" data-index="${products.indexOf(product)}">Edit</button>
          <button class="delete-button" data-index="${products.indexOf(product)}">Delete</button>
        </td>
      </tr>
    `;
  }
}

// Handle Edit and Delete button clicks
productList.addEventListener("click", function (event) {
  if (!(event.target instanceof Element)) {
    return;
  }

  let button = event.target.closest("button");

  if (!button) {
    return;
  }

  let productIndex = Number(button.dataset.index);
  let product = products[productIndex];

  if (!product) {
    return;
  }

  if (button.classList.contains("edit-button")) {
    editProduct(product.name);
  } else if (button.classList.contains("delete-button")) {
    deleteProduct(product.name);
  }
});

// Edit product
/**
 * @param {string} productName
 */
function editProduct(productName) {
  let product = products.find(
    /** @param {{name: string, price: number, quantity: number}} item */
    function (item) {
      return item.name === productName;
    },
  );

  if (!product) {
    return;
  }

  editingProductName = product.name;

  editProductNameInput.value = product.name;
  editProductPriceInput.value = product.price;
  editProductQuantityInput.value = product.quantity;

  editProductModal.style.display = "flex";
}
// Close Edit Product Modal
cancelEditBtn.addEventListener("click", function () {
  editProductModal.style.display = "none";
});

// Save Edited Product
editProductForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let newName = editProductNameInput.value.trim();
  let newPrice = Number(editProductPriceInput.value);
  let newQuantity = Number(editProductQuantityInput.value);

  if (newName === "") {
    alert("Please enter a product name!");
    return;
  }

  let product = products.find(
    /** @param {{name: string, price: number, quantity: number}} item */
    function (item) {
      return item.name === editingProductName;
    },
  );

  if (!product) {
    return;
  }

  let duplicateProduct = products.find(
    /** @param {{name: string, price: number, quantity: number}} item */
    function (item) {
      return (
        item.name.toLowerCase() === newName.toLowerCase() && item !== product
      );
    },
  );

  if (duplicateProduct) {
    alert("A product with this name already exists!");
    return;
  }

  if (newPrice <= 0 || !Number.isFinite(newPrice)) {
    alert("Please enter a valid price!");
    return;
  }

  if (newQuantity < 0 || !Number.isInteger(newQuantity)) {
    alert("Please enter a valid quantity!");
    return;
  }

  // Update historical sale names
  for (let sale of sales) {
    if (sale.name === editingProductName) {
      sale.name = newName;
    }
  }

  product.name = newName;
  product.price = newPrice;
  product.quantity = newQuantity;

  saveData();
  displayProducts();
  displayStock();
  displaySales();
  updateProductOptions();
  updateAdjustmentOptions();
  updateDashboard();

  editProductModal.style.display = "none";
  editProductForm.reset();

  showNotification("Product updated successfully!");
});

/**
 * @param {string} productName
 */
function deleteProduct(productName) {
  let existingSale = sales.find(
    /** @param {{name: string, quantity: number, price: number, total: number}} sale */
    function (sale) {
      return sale.name === productName;
    },
  );

  if (existingSale) {
    cannotDeleteModal.style.display = "flex";
    return;
  }

  deletingProductName = productName;

  deleteProductMessage.textContent =
    "Are you sure you want to delete " + productName + "?";

  deleteProductModal.style.display = "flex";
}
// Cancel Product Deletion
cancelDeleteBtn.addEventListener("click", function () {
  deleteProductModal.style.display = "none";
});

// Confirm Product Deletion
confirmDeleteBtn.addEventListener("click", function () {
  let productIndex = products.findIndex(
    /** @param {{name: string, price: number, quantity: number}} item */
    function (item) {
      return item.name === deletingProductName;
    },
  );

  if (productIndex === -1) {
    return;
  }

  products.splice(productIndex, 1);

  saveData();
  displayProducts();
  displayStock();
  updateProductOptions();
  updateAdjustmentOptions();
  updateDashboard();

  deleteProductModal.style.display = "none";

  showNotification("Product deleted successfully!");
});
// Close Cannot Delete Product Warning Modal
closeCannotDeleteBtn.addEventListener("click", function () {
  cannotDeleteModal.style.display = "none";
});
// Close Insufficient Stock Modal
closeInsufficientStockBtn.addEventListener("click", function () {
  insufficientStockModal.style.display = "none";
});

// Display stock management
function displayStock() {
  stockList.innerHTML = "";

  for (let product of products) {
    let status;
    let statusClass;

    if (product.quantity === 0) {
      status = "Out of Stock";
      statusClass = "out-of-stock";
    } else if (product.quantity <= Number(lowStockThreshold.value)) {
      status = "Low Stock";
      statusClass = "low-stock";
    } else {
      status = "In Stock";
      statusClass = "in-stock";
    }

    stockList.innerHTML += `
      <tr>
        <td>${product.name}</td>
        <td>${product.quantity}</td>
        <td>
          <span class="stock-status ${statusClass}">
            ${status}
          </span>
        </td>
      </tr>
    `;
  }
}

// Display sales history
function displaySales() {
  salesList.innerHTML = "";

  for (let sale of sales) {
    salesList.innerHTML += `
      <tr>
        <td>${sale.id || "—"}</td>
        <td>${sale.name}</td>
        <td>${sale.quantity}</td>
        <td>R${sale.price}</td>
        <td>R${sale.total}</td>
        <td>${sale.date || "Not recorded"}</td>
      </tr>
    `;
  }
}
function displayAdjustmentHistory() {
  adjustmentHistoryList.innerHTML = "";

  for (let adjustment of adjustments) {
    adjustmentHistoryList.innerHTML += `
      <tr>
        <td>${adjustment.name}</td>
        <td>${adjustment.type}</td>
        <td>${adjustment.reason || "Not recorded"}</td>
        <td>${adjustment.quantity}</td>
        <td>${adjustment.date}</td>
      </tr>
      
    `;
  }
}

// Update sales product dropdown
function updateProductOptions() {
  saleProduct.innerHTML = '<option value="">Choose a product</option>';

  for (let product of products) {
    saleProduct.innerHTML += `
      <option value="${product.name}">${product.name}</option>
    `;
  }
}
function updateAdjustmentOptions() {
  adjustmentProduct.innerHTML = '<option value="">Choose a product</option>';

  for (let product of products) {
    adjustmentProduct.innerHTML += `
      <option value="${product.name}">${product.name}</option>
    `;
  }
}
// Apply application theme
/**
 * @param {"light" | "dark"} theme
 */
function applyTheme(theme) {
  document.body.classList.toggle("dark-mode", theme === "dark");
}

// Update dashboard
function updateDashboard() {
  totalProducts.textContent = products.length;
  totalSales.textContent = sales.length;

  let lowStock = 0;

  for (let product of products) {
    if (product.quantity <= Number(lowStockThreshold.value)) {
      lowStock++;
    }
  }

  lowStockItems.textContent = lowStock;
  // Low-stock and out-of-stock notifications
  if (lowStockNotifications.checked) {
    let activeStockAlerts = products
      .filter(
        /**
         * @param {{name: string, price: number, quantity: number}} product
         */
        function (product) {
          return product.quantity <= Number(lowStockThreshold.value);
        },
      )
      .map(
        /**
         * @param {{name: string, price: number, quantity: number}} product
         */
        function (product) {
          return {
            name: product.name,
            type: product.quantity === 0 ? "out-of-stock" : "low-stock",
          };
        },
      );

    // Remove dismissed alerts that are no longer active
    dismissedLowStockProducts = dismissedLowStockProducts.filter(
      /**
       * @param {string} alertKey
       */
      function (alertKey) {
        return activeStockAlerts.some(
          /**
           * @param {{name: string, type: string}} alert
           */
          function (alert) {
            return alertKey === alert.type + ":" + alert.name;
          },
        );
      },
    );

    // Find alerts that have not been dismissed
    let newStockAlerts = activeStockAlerts.filter(
      /**
       * @param {{name: string, type: string}} alert
       */
      function (alert) {
        let alertKey = alert.type + ":" + alert.name;

        return !dismissedLowStockProducts.includes(alertKey);
      },
    );

    if (newStockAlerts.length > 0) {
      let outOfStockNames = newStockAlerts
        .filter(
          /**
           * @param {{name: string, type: string}} alert
           */
          function (alert) {
            return alert.type === "out-of-stock";
          },
        )
        .map(
          /**
           * @param {{name: string, type: string}} alert
           */
          function (alert) {
            return alert.name;
          },
        );

      let lowStockNames = newStockAlerts
        .filter(
          /**
           * @param {{name: string, type: string}} alert
           */
          function (alert) {
            return alert.type === "low-stock";
          },
        )
        .map(
          /**
           * @param {{name: string, type: string}} alert
           */
          function (alert) {
            return alert.name;
          },
        );

      let message = "";

      if (outOfStockNames.length > 0) {
        message += "Out of stock: " + outOfStockNames.join(", ");
      }

      if (lowStockNames.length > 0) {
        if (message !== "") {
          message += " | ";
        }

        message += "Low stock: " + lowStockNames.join(", ");
      }

      showLowStockAlert(message);
    } else {
      lowStockNotification.style.display = "none";
    }
  } else {
    lowStockNotification.style.display = "none";
  }

  totalRevenue.textContent = "R" + revenue.toFixed(2);
  // Calculate total units sold
  let unitsSold = 0;

  for (let sale of sales) {
    unitsSold += sale.quantity;
  }

  totalUnitsSold.textContent = unitsSold;
  // Calculate best-selling product
  let productSales = {};

  for (let sale of sales) {
    if (productSales[sale.name]) {
      productSales[sale.name] += sale.quantity;
    } else {
      productSales[sale.name] = sale.quantity;
    }
  }

  let bestProduct = "No sales yet";
  let highestSales = 0;

  for (let productName in productSales) {
    if (productSales[productName] > highestSales) {
      highestSales = productSales[productName];
      bestProduct = productName;
    }
  }

  bestSellingProduct.textContent = bestProduct;
  displaySalesChart();
}
// Display Sales Performance Chart
function displaySalesChart() {
  salesChart.innerHTML = "";

  let productRevenue = {};

  // Calculate revenue for each product
  for (let sale of sales) {
    if (productRevenue[sale.name]) {
      productRevenue[sale.name] += sale.total;
    } else {
      productRevenue[sale.name] = sale.total;
    }
  }

  let productNames = Object.keys(productRevenue);

  // Calculate total revenue from all products
  let chartRevenue = 0;

  for (let productName of productNames) {
    chartRevenue += productRevenue[productName];
  }

  chartTotalRevenue.textContent = "Total Revenue: R" + chartRevenue.toFixed(2);

  // Sort products by revenue (highest to lowest)
  productNames.sort(function (a, b) {
    return productRevenue[b] - productRevenue[a];
  });

  // Check if there are any sales
  if (productNames.length === 0) {
    salesChart.innerHTML = "<p>No sales data yet.</p>";
    return;
  }

  // Find the highest product revenue
  let highestRevenue = 0;

  for (let productName of productNames) {
    if (productRevenue[productName] > highestRevenue) {
      highestRevenue = productRevenue[productName];
    }
  }

  // Create a bar for each product
  for (let productName of productNames) {
    let revenueAmount = productRevenue[productName];

    let percentage = (revenueAmount / highestRevenue) * 100;

    let barColor = revenueAmount === highestRevenue ? "#059669" : "#2563eb";

    salesChart.innerHTML += `
      <div class="chart-row">
        <div class="chart-label">
          <span>${productName}</span>
          <strong>R${revenueAmount.toFixed(2)}</strong>
        </div>

        <div class="chart-bar-background">
          <div
            class="chart-bar"
            style="width: ${percentage}%; background-color: ${barColor};"
          ></div>
        </div>
      </div>
    `;
  }
}

// Add new product
productForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("productName").value.trim();

  if (name === "") {
    alert("Please enter a product name!");
    return;
  }

  /** @type {{name: string, price: number, quantity: number} | undefined} */
  let existingProduct = products.find(
    /** @param {{name: string, price: number, quantity: number}} product */
    function (product) {
      return product.name.toLowerCase() === name.toLowerCase();
    },
  );

  if (existingProduct) {
    alert("This product already exists!");
    return;
  }

  let price = Number(document.getElementById("price").value);

  if (price <= 0 || isNaN(price)) {
    alert("Please enter a price greater than zero!");
    return;
  }

  let quantity = Number(document.getElementById("quantity").value);

  if (quantity < 0 || !Number.isInteger(quantity)) {
    alert("Please enter a valid quantity!");
    return;
  }

  let newProduct = {
    name: name,
    price: price,
    quantity: quantity,
  };

  products.push(newProduct);

  saveData();
  displayProducts();
  displayStock();
  updateProductOptions();
  updateAdjustmentOptions();
  updateDashboard();

  productForm.reset();
  showNotification("Product added successfully!");
});

// Record a sale
salesForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let selectedProduct = saleProduct.value;

  if (selectedProduct === "") {
    alert("Please select a product!");
    return;
  }

  let quantitySold = Number(document.getElementById("quantitySold").value);

  if (quantitySold <= 0 || !Number.isInteger(quantitySold)) {
    alert("Please enter a valid quantity!");
    return;
  }

  let product = products.find(
    /** @param {{name: string, price: number, quantity: number}} item */
    function (item) {
      return item.name.toLowerCase() === selectedProduct.toLowerCase();
    },
  );

  if (!product) {
    alert("Please select a valid product!");
    return;
  }

  if (quantitySold > product.quantity) {
    insufficientStockModal.style.display = "flex";
    return;
  }

  product.quantity = product.quantity - quantitySold;

  let saleTotal = product.price * quantitySold;

  let transactionId = "TXN-" + Date.now();

  let newSale = {
    id: transactionId,
    name: product.name,
    quantity: quantitySold,
    price: product.price,
    total: saleTotal,
    date: new Date().toLocaleString(),
  };

  sales.push(newSale);
  revenue = revenue + saleTotal;

  saveData();

  displayProducts();
  displayStock();
  displaySales();
  updateProductOptions();
  updateAdjustmentOptions();
  updateDashboard();

  salesForm.reset();
  showNotification("Sale recorded successfully!");
});

//adjust products
stockAdjustmentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let selectedProduct = adjustmentProduct.value;

  let adjustmentType = document.getElementById("adjustmentType").value;
  let adjustmentReason = document.getElementById("adjustmentReason").value;

  let adjustmentQuantity = Number(
    document.getElementById("adjustmentQuantity").value,
  );

  let product = products.find(
    /** @param {{name: string, price: number, quantity: number}} item */
    function (item) {
      return item.name === selectedProduct;
    },
  );

  if (!product) {
    alert("Please select a valid product!");
    return;
  }

  adjustmentQuantityError.textContent = "";

  if (
    (adjustmentType === "add" || adjustmentType === "remove") &&
    adjustmentQuantity === 0
  ) {
    adjustmentQuantityError.textContent = "Quantity must be greater than 0.";
    return;
  }

  if (adjustmentQuantity < 0 || !Number.isInteger(adjustmentQuantity)) {
    alert("Please enter a valid quantity!");
    return;
  }
  if (adjustmentType === "add") {
    product.quantity = product.quantity + adjustmentQuantity;
  } else if (adjustmentType === "remove") {
    if (adjustmentQuantity > product.quantity) {
      alert("You cannot remove more stock than available!");
      return;
    }

    product.quantity = product.quantity - adjustmentQuantity;
  } else if (adjustmentType === "correct") {
    product.quantity = adjustmentQuantity;
  } else {
    alert("Please select a valid adjustment type!");
    return;
  }
  let newAdjustment = {
    name: product.name,
    type: adjustmentType,
    reason: adjustmentReason,
    quantity: adjustmentQuantity,
    date: new Date().toLocaleString(),
  };

  adjustments.push(newAdjustment);

  saveData();

  displayProducts();
  displayStock();
  displayAdjustmentHistory();
  updateDashboard();

  stockAdjustmentForm.reset();

  showNotification("Stock adjusted successfully!");
});
// Load all application displays when the page opens
displayProducts();
displayStock();
displaySales();
updateProductOptions();
updateAdjustmentOptions();
displayAdjustmentHistory();
updateDashboard();

// Clear quantity error when user changes input
document
  .getElementById("adjustmentQuantity")
  .addEventListener("input", function () {
    adjustmentQuantityError.textContent = "";
  });

function exportSalesToCSV() {
  let csvContent =
    "Transaction ID,Product,Quantity Sold,Unit Price,Total,Date and Time\n";

  for (let sale of sales) {
    let row = [
      sale.id,
      sale.name,
      sale.quantity,
      sale.price,
      sale.total,
      sale.date,
    ];

    csvContent += row.map(escapeCSV).join(",") + "\n";
  }

  let file = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  let downloadLink = document.createElement("a");

  downloadLink.href = URL.createObjectURL(file);
  downloadLink.download = "StockMate-Sales-History.csv";

  downloadLink.click();

  setTimeout(function () {
    URL.revokeObjectURL(downloadLink.href);
  }, 1000);
}

function exportAdjustmentsToCSV() {
  let csvContent = "Product,Adjustment Type,Reason,Quantity,Date and Time\n";

  for (let adjustment of adjustments) {
    let row = [
      adjustment.name,
      adjustment.type,
      adjustment.reason,
      adjustment.quantity,
      adjustment.date,
    ];

    csvContent += row.map(escapeCSV).join(",") + "\n";
  }

  let file = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  let downloadLink = document.createElement("a");

  downloadLink.href = URL.createObjectURL(file);
  downloadLink.download = "StockMate-Adjustment-History.csv";

  downloadLink.click();

  setTimeout(function () {
    URL.revokeObjectURL(downloadLink.href);
  }, 1000);
}

function exportInventoryToCSV() {
  let csvContent = "Product,Price,Quantity,Stock Status\n";

  for (let product of products) {
    let status;

    if (product.quantity === 0) {
      status = "Out of Stock";
    } else if (product.quantity <= Number(lowStockThreshold.value)) {
      status = "Low Stock";
    } else {
      status = "In Stock";
    }

    let row = [product.name, product.price, product.quantity, status];

    csvContent += row.map(escapeCSV).join(",") + "\n";
  }

  let file = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  let downloadLink = document.createElement("a");

  downloadLink.href = URL.createObjectURL(file);
  downloadLink.download = "StockMate-Product-Inventory.csv";

  downloadLink.click();

  setTimeout(function () {
    URL.revokeObjectURL(downloadLink.href);
  }, 1000);
}

exportBtn.addEventListener("click", function () {
  let selectedType = exportType.value;

  if (selectedType === "") {
    exportError.textContent = "Please select data to export.";
    return;
  }

  exportError.textContent = "";

  let exportNames = {
    sales: "Sales History",
    adjustments: "Stock Adjustment History",
    inventory: "Product Inventory",
  };

  exportConfirmMessage.textContent =
    "Are you sure you want to export " + exportNames[selectedType] + "?";

  exportConfirmModal.style.display = "flex";
});
// Clear Export Error When Data Type Is Selected
exportType.addEventListener("change", function () {
  exportError.textContent = "";
});
// Cancel Export
cancelExportBtn.addEventListener("click", function () {
  exportConfirmModal.style.display = "none";
});

// Confirm Export
confirmExportBtn.addEventListener("click", function () {
  let selectedType = exportType.value;

  if (selectedType === "sales") {
    exportSalesToCSV();
  } else if (selectedType === "adjustments") {
    exportAdjustmentsToCSV();
  } else if (selectedType === "inventory") {
    exportInventoryToCSV();
  }

  exportConfirmModal.style.display = "none";

  showNotification("Export requested. Check your downloads.");
});

/**
 * @param {unknown} value
 */
function escapeCSV(value) {
  let text = String(value ?? "");

  return '"' + text.replace(/"/g, '""') + '"';
}

// Open Clear Sales History Modal
clearSalesBtn.addEventListener("click", function () {
  clearSalesModal.style.display = "flex";
});

// Confirm Clear Sales History
confirmClearSalesBtn.addEventListener("click", function () {
  sales = [];
  revenue = 0;

  saveData();
  displaySales();
  updateDashboard();

  clearSalesModal.style.display = "none";

  showNotification("Sales history and revenue cleared successfully!");
});

// Cancel Clear Sales History
cancelClearSalesBtn.addEventListener("click", function () {
  clearSalesModal.style.display = "none";
});

// Open Clear Adjustment History Modal
clearAdjustmentsBtn.addEventListener("click", function () {
  clearAdjustmentsModal.style.display = "flex";
});

// Confirm Clear Adjustment History
confirmClearAdjustmentsBtn.addEventListener("click", function () {
  adjustments = [];

  saveData();
  displayAdjustmentHistory();

  clearAdjustmentsModal.style.display = "none";

  showNotification("Stock adjustment history cleared successfully!");
});

// Cancel Clear Adjustment History
cancelClearAdjustmentsBtn.addEventListener("click", function () {
  clearAdjustmentsModal.style.display = "none";
});

/**
 * @param {string} message
 */
function showNotification(message) {
  let notificationMessage = document.getElementById("notificationMessage");

  notificationMessage.textContent = message;

  if (lowStockNotification.style.display === "block") {
    notification.style.top = "170px";
  } else {
    notification.style.top = "90px";
  }

  notification.style.display = "block";

  clearTimeout(notificationTimeout);

  notificationTimeout = setTimeout(function () {
    notification.style.display = "none";
  }, 3000);
}
// Display persistent low-stock alert
/**
 * @param {string} message
 */
function showLowStockAlert(message) {
  lowStockMessage.textContent = message;
  lowStockNotification.style.display = "block";
}
// Close low-stock alert
let closeNotificationBtn = document.getElementById("closeNotificationBtn");

closeNotificationBtn.addEventListener("click", function () {
  dismissedLowStockProducts = products
    .filter(
      /**
       * @param {{name: string, price: number, quantity: number}} product
       */
      function (product) {
        return (
          product.quantity >= 0 &&
          product.quantity <= Number(lowStockThreshold.value)
        );
      },
    )
    .map(
      /**
       * @param {{name: string, price: number, quantity: number}} product
       */
      function (product) {
        let alertType = product.quantity === 0 ? "out-of-stock" : "low-stock";

        return alertType + ":" + product.name;
      },
    );

  localStorage.setItem(
    "stockMateDismissedAlerts",
    JSON.stringify(dismissedLowStockProducts),
  );

  lowStockNotification.style.display = "none";
});

// Search products as the user types
productSearch.addEventListener("input", function () {
  displayProducts();
});
// Mobile Navigation Toggle
let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");
let sidebarOverlay = document.getElementById("sidebarOverlay");

// Open Profile Modal
let profileLink = navLinks.querySelector('a[href="#profile"]');

profileLink.addEventListener("click", function (event) {
  event.preventDefault();

  profileModal.style.display = "flex";
});
// Close Profile Modal
cancelProfileBtn.addEventListener("click", function () {
  profileModal.style.display = "none";
});

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");
  sidebarOverlay.classList.toggle("active");
});

// Open Settings Modal
let settingsLink = navLinks.querySelector('a[href="#settings"]');

settingsLink.addEventListener("click", function (event) {
  event.preventDefault();

  settingsModal.style.display = "flex";
});
// Close Settings Modal
closeSettingsBtn.addEventListener("click", function () {
  settingsModal.style.display = "none";
});
// Close sidebar after selecting a link
let navigationLinks = navLinks.querySelectorAll("a");

for (let link of navigationLinks) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    sidebarOverlay.classList.remove("active");
  });
}
// Close sidebar when clicking outside
sidebarOverlay.addEventListener("click", function () {
  navLinks.classList.remove("active");
  sidebarOverlay.classList.remove("active");
});

// Save Business Profile
profileForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let profile = {
    businessName: businessName.value.trim(),
    ownerName: ownerName.value.trim(),
    businessPhone: businessPhone.value.trim(),
    businessEmail: businessEmail.value.trim(),
  };

  localStorage.setItem("stockMateProfile", JSON.stringify(profile));

  alert("Profile saved successfully!");
  profileModal.style.display = "none";
});
// Load Saved Business Profile
let savedProfile = JSON.parse(localStorage.getItem("stockMateProfile"));

if (savedProfile) {
  businessName.value = savedProfile.businessName || "";
  ownerName.value = savedProfile.ownerName || "";
  businessPhone.value = savedProfile.businessPhone || "";
  businessEmail.value = savedProfile.businessEmail || "";
}

// Save Inventory Settings
saveSettingsBtn.addEventListener("click", function () {
  let settings = {
    lowStockThreshold: Number(lowStockThreshold.value),
    lowStockNotifications: lowStockNotifications.checked,
    theme: themeSelect.value,
  };

  if (
    !Number.isInteger(settings.lowStockThreshold) ||
    settings.lowStockThreshold < 1
  ) {
    thresholdError.textContent = "Enter a whole number of at least 1.";
    return;
  }

  thresholdError.textContent = "";
  localStorage.setItem("stockMateSettings", JSON.stringify(settings));
  applyTheme(settings.theme);

  // Refresh stock and dashboard
  displayStock();
  updateDashboard();

  showNotification("Settings saved successfully!");

  settingsModal.style.display = "none";
});

// Open Backup Confirmation Modal
backupDataBtn.addEventListener("click", function () {
  backupDataModal.style.display = "flex";
});
// Cancel Backup
cancelBackupBtn.addEventListener("click", function () {
  backupDataModal.style.display = "none";
});

// Confirm Backup
confirmBackupBtn.addEventListener("click", function () {
  backupDataModal.style.display = "none";
  backupData();
});

// Open backup file selector
restoreDataBtn.addEventListener("click", function () {
  restoreDataInput.click();
});
// Handle selected backup file
restoreDataInput.addEventListener("change", function () {
  let file = restoreDataInput.files[0];

  if (file) {
    selectedBackupFile = file;
    restoreDataModal.style.display = "flex";
  }

  restoreDataInput.value = "";
});
// Open Clear All Data Confirmation Modal
clearAllDataBtn.addEventListener("click", function () {
  clearAllDataModal.style.display = "flex";
});
// Cancel Clear All Data
cancelClearAllBtn.addEventListener("click", function () {
  clearAllDataModal.style.display = "none";
});

// Confirm Clear All Data
confirmClearAllBtn.addEventListener("click", function () {
  clearAllDataModal.style.display = "none";
  clearAllData();
});

// Cancel Restore
cancelRestoreBtn.addEventListener("click", function () {
  restoreDataModal.style.display = "none";
  selectedBackupFile = null;
});

// Confirm Restore
confirmRestoreBtn.addEventListener("click", function () {
  if (selectedBackupFile) {
    restoreData(selectedBackupFile);
  }

  restoreDataModal.style.display = "none";
  selectedBackupFile = null;
});

// Back Up StockMate Data
function backupData() {
  let backup = {
    products: JSON.parse(localStorage.getItem("stockMateProducts") || "[]"),
    sales: JSON.parse(localStorage.getItem("stockMateSales") || "[]"),
    revenue: JSON.parse(localStorage.getItem("stockMateRevenue") || "0"),
    adjustments: JSON.parse(
      localStorage.getItem("stockMateAdjustments") || "[]",
    ),
    settings: JSON.parse(localStorage.getItem("stockMateSettings") || "null"),
    profile: JSON.parse(localStorage.getItem("stockMateProfile") || "null"),
    dismissedAlerts: JSON.parse(
      localStorage.getItem("stockMateDismissedAlerts") || "[]",
    ),
  };

  let backupFile = new Blob([JSON.stringify(backup, null, 2)], {
    type: "application/json",
  });

  let downloadLink = document.createElement("a");

  downloadLink.href = URL.createObjectURL(backupFile);
  downloadLink.download = "StockMate-Backup.json";

  downloadLink.click();

  setTimeout(function () {
    URL.revokeObjectURL(downloadLink.href);
  }, 1000);

  showNotification("Backup created successfully!");
}

// Restore StockMate Data
/**
 * @param {File} file
 */
function restoreData(file) {
  let reader = new FileReader();

  reader.onload = function () {
    try {
      let backup = JSON.parse(String(reader.result));

      // Validate backup information
      let validProducts =
        Array.isArray(backup.products) &&
        backup.products.every(
          /**
           * @param {{name: string, price: number, quantity: number}} product
           */
          function (product) {
            return (
              product &&
              typeof product.name === "string" &&
              product.name.trim() !== "" &&
              Number.isFinite(product.price) &&
              product.price > 0 &&
              Number.isInteger(product.quantity) &&
              product.quantity >= 0
            );
          },
        );

      let validSales =
        Array.isArray(backup.sales) &&
        backup.sales.every(
          /**
           * @param {{name: string, quantity: number, price: number, total: number, id?: string, date?: string}} sale
           */
          function (sale) {
            return (
              sale &&
              typeof sale.name === "string" &&
              sale.name.trim() !== "" &&
              Number.isInteger(sale.quantity) &&
              sale.quantity > 0 &&
              Number.isFinite(sale.price) &&
              sale.price > 0 &&
              Number.isFinite(sale.total) &&
              sale.total >= 0 &&
              (sale.id === undefined || typeof sale.id === "string") &&
              (sale.date === undefined || typeof sale.date === "string")
            );
          },
        );

      let validAdjustments =
        Array.isArray(backup.adjustments) &&
        backup.adjustments.every(
          /**
           * @param {{name: string, type: string, reason?: string, quantity: number, date: string}} adjustment
           */

          function (adjustment) {
            let isValid =
              adjustment &&
              typeof adjustment.name === "string" &&
              adjustment.name.trim() !== "" &&
              ["add", "remove", "correct"].includes(adjustment.type) &&
              (adjustment.reason === undefined ||
                typeof adjustment.reason === "string") &&
              Number.isInteger(adjustment.quantity) &&
              adjustment.quantity >= 0 &&
              typeof adjustment.date === "string";

            return isValid;
          },
        );

      let validSettings =
        backup.settings === null ||
        (backup.settings &&
          typeof backup.settings === "object" &&
          !Array.isArray(backup.settings) &&
          Number.isInteger(backup.settings.lowStockThreshold) &&
          backup.settings.lowStockThreshold >= 1 &&
          typeof backup.settings.lowStockNotifications === "boolean" &&
          ["light", "dark"].includes(backup.settings.theme));

      let validProfile =
        backup.profile === null ||
        (backup.profile &&
          typeof backup.profile === "object" &&
          !Array.isArray(backup.profile) &&
          typeof backup.profile.businessName === "string" &&
          typeof backup.profile.ownerName === "string" &&
          typeof backup.profile.businessPhone === "string" &&
          typeof backup.profile.businessEmail === "string");

      if (
        !validProducts ||
        !validSales ||
        !Number.isFinite(backup.revenue) ||
        backup.revenue < 0 ||
        !validAdjustments ||
        !validSettings ||
        !validProfile ||
        !Array.isArray(backup.dismissedAlerts) ||
        !backup.dismissedAlerts.every(
          /**
           * @param {string} alert
           */
          function (alert) {
            return typeof alert === "string";
          },
        )
      ) {
        showNotification("Invalid StockMate backup file!");
        return;
      }

      // Restore saved information
      localStorage.setItem(
        "stockMateProducts",
        JSON.stringify(backup.products),
      );
      localStorage.setItem("stockMateSales", JSON.stringify(backup.sales));
      localStorage.setItem("stockMateRevenue", JSON.stringify(backup.revenue));
      localStorage.setItem(
        "stockMateAdjustments",
        JSON.stringify(backup.adjustments),
      );
      localStorage.setItem(
        "stockMateSettings",
        JSON.stringify(backup.settings),
      );
      localStorage.setItem("stockMateProfile", JSON.stringify(backup.profile));
      localStorage.setItem(
        "stockMateDismissedAlerts",
        JSON.stringify(backup.dismissedAlerts),
      );

      showNotification("StockMate data restored successfully!");

      location.reload();
    } catch (error) {
      showNotification("Could not restore backup file!");
    }
  };

  reader.readAsText(file);
}
// Clear All StockMate Data
function clearAllData() {
  // Remove StockMate saved information
  localStorage.removeItem("stockMateProducts");
  localStorage.removeItem("stockMateSales");
  localStorage.removeItem("stockMateRevenue");
  localStorage.removeItem("stockMateAdjustments");
  localStorage.removeItem("stockMateSettings");
  localStorage.removeItem("stockMateProfile");
  localStorage.removeItem("stockMateDismissedAlerts");

  showNotification("All StockMate data has been cleared!");

  location.reload();
}
