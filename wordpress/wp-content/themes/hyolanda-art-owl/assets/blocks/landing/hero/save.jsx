const { InnerBlocks, useBlockProps } = wp.blockEditor;

import { getColorClass } from '@utils/block-presets';

export default function Save({ attributes }) {
  const {
    backgroundType,
    backgroundColor,
    backgroundImageUrl,
    backgroundPosition,
  } = attributes;

  const blockProps = useBlockProps.save({
    className: [
      'landing-hero',
      backgroundType === 'image' && backgroundImageUrl
        ? 'landing-hero--has-image'
        : '',
      backgroundType === 'color' ? getColorClass(backgroundColor, 'background') : '',
    ]
      .filter(Boolean)
      .join(' '),
    style: {
      backgroundImage:
        backgroundType === 'image' && backgroundImageUrl
          ? `url("${backgroundImageUrl}")`
          : undefined,
      backgroundPosition:
        backgroundType === 'image' ? backgroundPosition : undefined,
    },
  });

  return (
    <section {...blockProps}>
      <div className="landing-hero__content">
        <InnerBlocks.Content />
      </div>
    </section>
  );
}
