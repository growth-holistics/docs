/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
import React from 'react';
import clsx from 'clsx';
import useWindowSize from '@theme/hooks/useWindowSize';
import DocPaginator from '@theme/DocPaginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import Seo from '@theme/Seo';
import DocItemFooter from '@theme/DocItemFooter';
import TOC from '@theme/TOC';
import TOCCollapsible from '@theme/TOCCollapsible';
import { MainHeading } from '@theme/Heading';
import styles from './styles.module.css';
import { ThemeClassNames } from '@docusaurus/theme-common';
import Button from '@mui/material/Button';

import { createTheme, ThemeProvider } from '@mui/material/styles';
import blue from '@mui/material/colors/blue';

import ReactTooltip from 'react-tooltip';



export default function DocItem(props) {

  const { content: DocContent } = props;
  const { metadata, frontMatter } = DocContent;
  const {
    image,
    keywords,
    hide_title: hideTitle,
    hide_table_of_contents: hideTableOfContents,
    toc_min_heading_level: tocMinHeadingLevel,
    toc_max_heading_level: tocMaxHeadingLevel,
  } = frontMatter;
  const { description, title } = metadata; // We only add a title if:
  // - user asks to hide it with frontmatter
  // - the markdown content does not already contain a top-level h1 heading

  const shouldAddTitle =
    !hideTitle && typeof DocContent.contentTitle === 'undefined';
  const windowSize = useWindowSize();
  const canRenderTOC =
    !hideTableOfContents && DocContent.toc && DocContent.toc.length > 0;
  const renderTocDesktop =
    canRenderTOC && (windowSize === 'desktop' || windowSize === 'ssr');


  const theme = createTheme({
    palette: {
      neutral: {
        main: '#009f6f',
        contrastText: '#fff',
      },
    },
    shadows: ["none"],
    typography: {
      button: {
        fontFamily: 'Inter, sans-serif',
        textTransform: 'none',
        fontSize: 15,
      }
    }
  });

  return (
    <>
      <Seo
        {...{
          title,
          description,
          keywords,
          image,
        }}
      />

      <div className="row">
        <div
          className={clsx('col', {
            [styles.docItemCol]: !hideTableOfContents,
          })}>
          <DocVersionBanner />
          <div className={styles.docItemContainer}>
            <article>
              <DocVersionBadge />

              {canRenderTOC && (
                <TOCCollapsible
                  toc={DocContent.toc}
                  minHeadingLevel={tocMinHeadingLevel}
                  maxHeadingLevel={tocMaxHeadingLevel}
                  className={clsx(
                    ThemeClassNames.docs.docTocMobile,
                    styles.tocMobile,
                  )}
                />
              )}

              <div
                className={clsx(ThemeClassNames.docs.docMarkdown, 'markdown')}>
                {/*
                Title can be declared inside md content or declared through frontmatter and added manually
                To make both cases consistent, the added title is added under the same div.markdown block
                See https://github.com/facebook/docusaurus/pull/4882#issuecomment-853021120
                */}
                {shouldAddTitle && <MainHeading>{title}</MainHeading>}

                <DocContent />
              </div>

              <DocItemFooter {...props} />
                  
              <ThemeProvider theme={theme}>
                <Button data-tip data-for="feedback-prompt" style={{ float: 'right', marginTop:'50px' }} variant="contained" color="neutral" onClick={() => {
                  javascript: void (window.open('https://form.jotform.com/203208444780049?url=' + window.location.href, 'blank', 'scrollbars=yes, toolbar=no, width=500, height=508,top={window.outerHeight / 2 + window.screenY - ( window.outerH / 2)}'))
                }}>Send us feedback → 
                </Button>

                <ReactTooltip id="feedback-prompt" type="dark">
                  <span>Let us know what you think about this document :)</span>
                </ReactTooltip>

              </ThemeProvider>
            </article>




            <div className="margin-vert--lg">
              <DocPaginator metadata={metadata} />
            </div>

            <DocPaginator previous={metadata.previous} next={metadata.next} />
          </div>



        </div>
        {renderTocDesktop && (
          <div className="col col--3">
            <TOC
              toc={DocContent.toc}
              minHeadingLevel={tocMinHeadingLevel}
              maxHeadingLevel={tocMaxHeadingLevel}
              className={ThemeClassNames.docs.docTocDesktop}
            />
          </div>
        )}
      </div>
    </>
  );
}
