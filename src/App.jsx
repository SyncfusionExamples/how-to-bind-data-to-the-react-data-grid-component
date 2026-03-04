import {GridComponent, ColumnsDirective,ColumnDirective, 
  Inject, Page, Sort, Filter } from '@syncfusion/ej2-react-grids';
import './App.css'
import {DataManager, ODataV4Adaptor} from '@syncfusion/ej2-data';

function App() {
  const data = new DataManager({
    url: 'https://services.odata.org/V4/Northwind/Northwind.svc/Orders',
    adaptor: new ODataV4Adaptor()
  });
  return (<div style={{padding:"20px"}}>
    <GridComponent dataSource={data} allowPaging={true} pageSettings={{pageSize: 5}}
      allowSorting={true} allowFiltering={true}>
      <ColumnsDirective>       
        <ColumnDirective field='OrderID' headerText='Order ID' width='100' 
        textAlign="Right" />
        <ColumnDirective field='CustomerID' headerText='Customer ID' width='100' />
        <ColumnDirective field='Freight' headerText='Freight' width='100' format="C2"
        textAlign="Right" />
        <ColumnDirective field='OrderDate' headerText='Order Date' width='100'
        format="yMd" textAlign="Right" />
        <ColumnDirective field='ShipName' headerText='Ship Name' width='100' />
      </ColumnsDirective> 
      <Inject services={[Page, Sort, Filter]}/>
    </GridComponent>
    </div>
  )
}

export default App


