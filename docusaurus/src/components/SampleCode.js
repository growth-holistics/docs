import React from 'react';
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

export default function SampleCode ({ rawResult, sql }) {
  const { columnDefs, rowData } = exploreResultToAggridData(rawResult);
  const { metadata } = rawResult;
  const aql = metadata['aql'] ;
  const executed_sql = sql ? sql : metadata['executed_sql'];

  return (
    <>
      <Tabs>
        <TabItem value="Result" label="Result" default>
          <div className="ag-theme-alpine" style={{ height: 300 }}>
            <AgGridReact rowData={rowData} columnDefs={columnDefs} />
          </div>
        </TabItem>
        <TabItem value="AQL" label="AQL">
          <div style={{ height: 300 }}>
            <CodeBlock language="jsx" metadata={metadata}>{aql}</CodeBlock>
          </div>
        </TabItem>
        <TabItem value="SQL" label="SQL">
          <div style={{ height: 300 }}>
            <CodeBlock language="sql">{executed_sql}</CodeBlock>
          </div>
        </TabItem>
      </Tabs>
    </>
  );
}
