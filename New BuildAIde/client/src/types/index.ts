export type ModeSelectionSectionProps = {
  onWaitlistClick: () => void;
};

export type SectionHeaderProps = {
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  className?: string;
  iconClass?: string
};

export type FeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  hoverBorderColor?: string;
};
