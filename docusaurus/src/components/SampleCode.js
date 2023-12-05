import React, { useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

function exploreResultToAggridData (result) {
  const columnDefs = [];
  const rowData = [];

  result.fields.forEach((field) => {
    columnDefs.push({
      headerName: field,
      field,
    });
  });

  result.records.forEach((record) => {
    const transformedRecord = {};
    record.forEach((data, index) => {
      transformedRecord[result.fields[index]] = data;
    });
    rowData.push(transformedRecord);
  });

  return {
    columnDefs,
    rowData,
  };
}

export default function SampleCode ({ rawResult }) {
  const result = JSON.parse(JSON.stringify(rawResult));
  console.log(result);
  const { columnDefs, rowData } = exploreResultToAggridData(result);
  const executedSql = result.metadata.executed_sql;
  const code = result.metadata.aql;
  const [resRowData, setResRowData] = useState(rowData);
  const [resColDefs, setResColDefs] = useState(columnDefs);

  return (
    <>
      <CodeBlock language="jsx">{code}</CodeBlock>
      <Tabs>
        <TabItem value="Result" label="Result" default>
          <div className="ag-theme-alpine" style={{ height: 500 }}>
            <AgGridReact rowData={resRowData} columnDefs={resColDefs} />
          </div>
        </TabItem>
        <TabItem value="SQL" label="SQL">
          <CodeBlock language="sql">{executedSql}</CodeBlock>
        </TabItem>
      </Tabs>
    </>
  );
}
