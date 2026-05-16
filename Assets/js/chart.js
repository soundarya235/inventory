// BAR CHART

    const salesCtx = document.getElementById('salesChart');

    new Chart(salesCtx, {

      type: 'bar',

      data: {

        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],

        datasets: [{
          label: 'Sales',

          data: [1200, 1900, 1500, 2200, 1800, 2500],

          borderWidth: 1
        }]
      },

      options: {
        responsive: true
      }

    });


    // PIE CHART

    const categoryCtx = document.getElementById('categoryChart');

    new Chart(categoryCtx, {

      type: 'pie',

      data: {

        labels: ['Vegetables', 'Dairy', 'Snacks', 'Beverages'],

        datasets: [{

          label: 'Products',

          data: [30, 20, 25, 15],

          borderWidth: 1

        }]
      },

      options: {
        responsive: true
      }

    });