import React from 'react';
import {Redirect} from '@docusaurus/router';
import Head from '@docusaurus/Head';


function Home() {
  return(
    <div>

      <MySEO></MySEO>
      <Redirect to="/docs/" />

    </div>
    
  )
}


const MySEO = () => (
  <Head>
    <meta property="og:image" content="https://cdn.holistics.io/docs/logo.png"></meta>
    <meta property="og:type" content="website"></meta>
    <meta property="og:description" content="Learn how to use Holistics to allow everyone in your organization to get the business data they need without bothering technical teams." />
  </Head>
);

export default Home;
