import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import VideoPlayer from '@theme/VideoPlayer';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

const DocImage = (props) => {
  return (
    <div className="docimage-wrapper">
      <img {...props} />
    </div>
  );
};

export default {
  ...MDXComponents,
  img: DocImage,
  VideoPlayer: VideoPlayer,
  Tabs: Tabs,
  TabItem: TabItem,
}; 