import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  icon: React.ReactNode;
  description?: string;
}

export interface FeatureItem {
  title: string;
  description?: string;
  icon: React.ReactNode;
}