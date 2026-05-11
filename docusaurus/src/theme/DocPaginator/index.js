import React from 'react';
import { useLocation } from '@docusaurus/router';
import DocPaginator from '@theme-original/DocPaginator';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import ReactTooltip from 'react-tooltip';

export default function DocPaginatorWrapper(props) {
  const { pathname } = useLocation();
  const mdUrl = pathname.replace(/\/$/, '') + '.md';

  return (
    <>
      <DocPaginator {...props} />

      <Divider light style={{ marginTop: '10px', marginBotton: '10px' }} />
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginTop: '10px', gap: '5px' }}>
        <Button variant="outlined" size="small" style={{ backgroundColor: '#009f6f' }} data-tip data-for="feedback-prompt" onClick={() => {
          javascript: void (window.open('https://form.jotform.com/203208444780049?url=' + window.location.href, 'blank', 'scrollbars=yes, toolbar=no, width=500, height=508,top={window.outerHeight / 2 + window.screenY - ( window.outerH / 2)}'))
        }}>
          <span style={{ textTransform: 'none', color: '#ffffff', fontSize: '15px' }}>Send us feedback ►</span>
        </Button>

        <Button
          variant="outlined"
          size="small"
          style={{ backgroundColor: '#009f6f' }}
          href={mdUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span style={{ textTransform: 'none', color: '#ffffff', fontSize: '15px' }}>Open Markdown</span>
        </Button>

        <ReactTooltip id="feedback-prompt">
          <span>Let us know what you think about this document :)</span>
        </ReactTooltip>
      </div>
    </>
  );
}
