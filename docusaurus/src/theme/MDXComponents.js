import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import VideoPlayer from '@theme/VideoPlayer';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import { EventProperties, EventProperty } from '@site/src/components/EventProperties';
import { Hero, CardGrid, Card, Columns, Aside } from '@site/src/components/Layout';

const DocImage = (props) => {
  return (
    <div className="docimage-wrapper">
      <img {...props} />
    </div>
  );
};

const DocTable = ({ style, ...props }) => {
  return (
    <div className="table-wrapper">
      <table {...props} style={{ ...style, height: 'auto' }} />
    </div>
  );
};

export default {
  ...MDXComponents,
  img: DocImage,
  table: DocTable,
  VideoPlayer: VideoPlayer,
  Tabs: Tabs,
  TabItem: TabItem,
  EventProperties: EventProperties,
  EventProperty: EventProperty,
  Hero: Hero,
  CardGrid: CardGrid,
  Card: Card,
  Columns: Columns,
  Aside: Aside,
};