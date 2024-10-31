import React from 'react';
import { AgGridReact } from 'ag-grid-react';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

import styles from './styles.module.css';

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

export default function SampleCode ({
  title,
  rawResult,
  sql,
}) {
  const { columnDefs, rowData } = exploreResultToAggridData(rawResult);
  const { metadata } = rawResult;
  const aql = metadata['aql'] ;
  const executed_sql = sql ? sql : metadata['executed_sql'];
  const autoHeight = rowData.length < 10;

  const [darkTheme, setDarkTheme] = React.useState(false);
  React.useEffect(() => {
    setDarkTheme(document.querySelector('html').dataset.theme === 'dark');

    const observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        if (mutation.type === "attributes") {
          mutation.target.dataset.theme === 'dark' ? setDarkTheme(true) : setDarkTheme(false);
        }
      });
    });

    observer.observe(document.querySelector('html'), {
      attributeFilter: ['data-theme'],
    });
  });

  return (
    <>
      <CodeBlock
        title={title}
        language="jsx"
        metadata={metadata}
      >
        {aql}
      </CodeBlock>
      <div className={styles.aqlResult}>
        <Tabs className={styles.tabs}>
          <TabItem value="Result" label="Result" default>
            <div
              className={ darkTheme ? 'ag-theme-alpine-dark' : 'ag-theme-alpine' }
              style={{
                maxHeight: 300,
                ...!autoHeight && { height: 300 },
              }}
            >
              <AgGridReact
                rowData={rowData}
                columnDefs={columnDefs}
      domLayout={autoHeight ? 'autoHeight' : 'normal'}
              />
            </div>
          </TabItem>
          <TabItem value="SQL" label="SQL">
            <CodeBlock language="sql" rounded={false}>
              {executed_sql}
            </CodeBlock>
          </TabItem>
        </Tabs>
      </div>
    </>
  );
}
