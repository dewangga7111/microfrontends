import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
  componentName: string;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Remote Component failed to load:', error, errorInfo);
  }

  public componentDidUpdate(prevProps: Props) {
    if (prevProps.componentName !== this.props.componentName && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  public render() {
    if (this.state.hasError) {
      return (
        <aside>
          <div className="bg-red-50 rounded-2xl shadow-sm border border-red-200 flex flex-col items-center justify-center p-8 text-center">
            <h3 className="text-red-800 font-bold mb-2">{this.props.componentName} Tidak Tersedia</h3>
            <p className="text-xs text-red-500">Service Microfrontend terputus atau gagal dimuat.</p>
          </div>
        </aside>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
