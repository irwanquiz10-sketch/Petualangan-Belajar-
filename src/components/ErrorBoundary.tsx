import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : 'Terjadi kesalahan tidak terduga.',
    };
  }

  componentDidCatch(error: unknown): void {
    console.error('NusaQuest ErrorBoundary:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FDF6E3] text-[#1B4332] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#1B4332]/20 p-6 shadow-xl space-y-4 text-center">
            <h1 className="font-display text-xl font-bold">Terjadi Gangguan Sinkronisasi</h1>
            <p className="text-sm text-[#1B4332]/80 leading-relaxed">
              Aplikasi mengalami kendala saat memuat data atau izin akses database. Muat ulang halaman untuk memulihkan sesi Anda.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-xl bg-[#1B4332] text-[#FDF6E3] text-sm font-bold hover:bg-[#143326]"
            >
              Muat Ulang Aplikasi
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
