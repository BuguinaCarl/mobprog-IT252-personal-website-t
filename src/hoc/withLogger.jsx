import { useEffect } from 'react';

const withLogger = (WrappedComponent, componentName) => {
  return (props) => {
    useEffect(() => {
      console.log(`Viewed: ${componentName} (${props.title})`);
    }, [props.title]);

    return <WrappedComponent {...props} />;
  };
};

export default withLogger;
