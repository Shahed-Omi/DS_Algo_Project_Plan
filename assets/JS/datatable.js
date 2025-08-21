$(document).ready(function() {

    $('#dtable').DataTable({
        ajax: {
            url: "assets/JS/data.json",
            dataSrc: "data"
        },
        columns: [
            { data: "order", visible: false }, // hidden column for sorting
            { data: "category", title: "Category" },
            { data: "algo", title: "Data Structure / Algorithm" },
            { data: "project", title: "Project / Example" },
            { data: "concept", title: "Key Concepts" }
        ],
        order: [[0, "asc"]], // sort by hidden "order" column
        responsive: true,
        paging: true,
        searching: true,
        ordering: true,
        pageLength: 5,
        lengthMenu: [5, 10, 15, 20],
        language: {
            search: "Filter table:",
            lengthMenu: "Show _MENU_ entries",
            info: "Showing _START_ to _END_ of _TOTAL_ entries",
            paginate: {
                first: "First",
                last: "Last",
                next: "Next",
                previous: "Previous"
            }
        }
    });
});
