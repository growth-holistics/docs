import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import VideoPlayer from '@theme/VideoPlayer';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

export default {
  ...MDXComponents,
  VideoPlayer: VideoPlayer,
  Tabs: Tabs,
  TabItem: TabItem,
}; 