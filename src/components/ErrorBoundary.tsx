import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'เกิดข้อผิดพลาดที่ไม่คาดคิด',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App ErrorBoundary:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#E8E3DC] rounded-3xl p-8 text-center shadow-sm">
            <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-[#8C2D46]/10 text-[#8C2D46] flex items-center justify-center">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h1 className="font-display text-2xl font-semibold text-[#231B1E] mb-3">
              ขออภัย เกิดข้อผิดพลาดชั่วคราว
            </h1>
            <p className="text-sm text-[#5E5256] leading-relaxed mb-6">
              ระบบไม่สามารถโหลดหรือบันทึกข้อมูลได้ในขณะนี้ กรุณาลองโหลดหน้าใหม่อีกครั้ง
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#8C2D46] text-white font-medium text-base flex items-center justify-center gap-2 hover:bg-[#742339] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              โหลดหน้าใหม่
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
