import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="pt-32 md:pt-40 pb-28 md:pb-36 px-5 sm:px-8">
      <div className="max-w-xl mx-auto text-center space-y-6">
        <p className="text-xs tracking-[0.26em] text-[#5E6B55]">404 · PAGE NOT FOUND</p>
        <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-light text-[#3B2F2A] leading-none">
          Quietly Lost
        </h1>
        <p className="text-sm sm:text-base text-[#5C4E47] leading-relaxed">
          요청하신 페이지를 찾을 수 없습니다. 주소가 변경되었거나 삭제되었을 수 있습니다.
        </p>
        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 bg-[#3B2F2A] text-[#F6F2EC] text-xs tracking-[0.16em] hover:bg-[#52433D] transition-colors"
          >
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>메인으로 돌아가기</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
