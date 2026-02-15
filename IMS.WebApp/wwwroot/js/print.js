window.printTable = function (element) {
    const printWindow = window.open('', '_blank');
    printWindow.document.write('<html><head><title>Imprimir Tabela</title>');
    printWindow.document.write('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css">');
    printWindow.document.write('<style>');
    printWindow.document.write('body { margin: 20px; }');
    printWindow.document.write('table { border-collapse: collapse; width: 100%; }');
    printWindow.document.write('th, td { border: 1px solid #dee2e6; padding: 8px; text-align: left; }');
    printWindow.document.write('th { background-color: #f8f9fa; font-weight: bold; }');
    printWindow.document.write('tr:nth-child(even) { background-color: #f8f9fa; }');
    printWindow.document.write('</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write(element.innerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();

    // Aguarda o carregamento do CSS antes de imprimir
    printWindow.onload = function () {
        setTimeout(function () {
            printWindow.print();
        }, 500);
    };
};
