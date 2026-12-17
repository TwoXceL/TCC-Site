import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  AlertCircle,
  Loader2,
  Mail,
} from 'lucide-react';
import { Footer } from '../components/Footer';

interface VerifiedFile {
  id: string;
  title: string;
  description: string;
  format: string;
  filename: string;
  size_bytes: number;
  download_url: string;
}

interface VerificationState {
  status: 'missing' | 'loading' | 'verified' | 'error';
  customerName?: string | null;
  files: VerifiedFile[];
  errorMessage?: string;
}

export const BookDownload: React.FC = () => {
  const [searchParams] = useSearchParams();
  const sessionId = (searchParams.get('session_id') ?? '').trim();
  const autoTriggeredRef = useRef(false);

  const [state, setState] = useState<VerificationState>(() =>
    sessionId
      ? { status: 'loading', files: [] }
      : {
          status: 'missing',
          files: [],
          errorMessage:
            'No Stripe checkout session ID was found in this link. Please open your post-checkout redirect link directly after completing payment.',
        },
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!sessionId) {
      setState({
        status: 'missing',
        files: [],
        errorMessage:
          'No Stripe checkout session ID was found in this link. Please open your post-checkout redirect link directly after completing payment.',
      });
      return;
    }

    let cancelled = false;
    autoTriggeredRef.current = false;
    setState({ status: 'loading', files: [] });

    fetch(`/api/ebook-delivery.php?action=verify&session_id=${encodeURIComponent(sessionId)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
      .then(async (res) => {
        const contentType = res.headers.get('content-type') ?? '';
        if (!contentType.includes('application/json')) {
          throw new Error(`Unexpected response from verification endpoint (HTTP ${res.status}).`);
        }
        const data = await res.json();
        if (!res.ok || !data?.verified) {
          throw new Error(data?.error || `Unable to verify checkout session (HTTP ${res.status}).`);
        }
        if (!cancelled) {
          setState({
            status: 'verified',
            customerName: data.customer_name ?? null,
            files: Array.isArray(data.files) ? data.files : [],
          });
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({
            status: 'error',
            files: [],
            errorMessage:
              err instanceof Error
                ? err.message
                : 'Unable to verify your checkout session right now.',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  // Automatically trigger sequential downloads of the EPUB book and PDF workbook once verified
  useEffect(() => {
    if (state.status !== 'verified' || state.files.length === 0 || autoTriggeredRef.current) {
      return;
    }
    autoTriggeredRef.current = true;

    const timers: number[] = [];
    const frames: HTMLIFrameElement[] = [];

    state.files.forEach((file, idx) => {
      const timer = window.setTimeout(() => {
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = file.download_url;
        document.body.appendChild(iframe);
        frames.push(iframe);
      }, idx * 1000);
      timers.push(timer);
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      frames.forEach((f) => f.remove());
    };
  }, [state.status, state.files]);

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#1E2522] flex flex-col justify-between">
      <Helmet>
        <title>Download Your Digital Edition | The Conscious Collective</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <section className="pt-40 pb-24 px-4 md:px-12 max-w-3xl mx-auto w-full">
        <Link
          to="/books/the-patterns-we-love-by"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-bold text-[#3D5247] hover:text-[#C2613D] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft size={14} />
          Back to Book Overview
        </Link>

        {state.status === 'loading' && (
          <div className="p-10 bg-white border border-[#1F3D26]/15 rounded-sm shadow-lg text-center space-y-4">
            <Loader2 className="w-8 h-8 text-[#C2613D] animate-spin mx-auto" />
            <h1 className="text-3xl font-serif text-[#1F3D26]">Verifying Your Purchase</h1>
            <p className="text-sm font-body text-[#1E2522]/75 max-w-md mx-auto leading-relaxed">
              Confirming your Stripe checkout session and preparing your EPUB book and 88-page Companion Workbook PDF.
            </p>
          </div>
        )}

        {state.status === 'verified' && (
          <div className="p-8 sm:p-10 bg-white border border-[#1F3D26]/15 rounded-sm shadow-xl space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1F3D26]/10 rounded-full text-[#1F3D26]">
                <CheckCircle2 className="w-4 h-4 text-[#1F3D26]" />
                <span className="text-[11px] uppercase tracking-[0.25em] font-bold">
                  Payment Verified
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif text-[#1F3D26]">
                Thank You{state.customerName ? `, ${state.customerName}` : ''}. Your Downloads Have Started.
              </h1>
              <p className="text-sm sm:text-base font-body text-[#1E2522]/75 leading-relaxed">
                Your EPUB book and 88-page Companion Workbook PDF are downloading automatically. If your browser blocked either download, use the buttons below.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {state.files.map((file) => (
                <div
                  key={file.id}
                  className="p-5 bg-[#FAF6F0] border border-[#1F3D26]/15 rounded-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest font-bold text-[#C2613D]">
                        {file.format === 'EPUB' ? <BookOpen size={14} /> : <FileText size={14} />}
                        {file.format} File
                      </span>
                      <span className="text-[11px] font-body text-[#1E2522]/55">
                        {(file.size_bytes / (1024 * 1024)).toFixed(1)} MB
                      </span>
                    </div>
                    <h2 className="text-lg font-serif font-bold text-[#1F3D26] leading-snug">
                      {file.title}
                    </h2>
                    <p className="text-xs font-body text-[#1E2522]/70 leading-relaxed">
                      {file.description}
                    </p>
                  </div>

                  <a
                    href={file.download_url}
                    download={file.filename}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3.5 bg-[#C2613D] text-white text-xs uppercase tracking-[0.2em] font-bold rounded-sm shadow hover:bg-[#A84F2E] transition-all cursor-pointer"
                  >
                    <Download size={15} />
                    Download {file.format}
                  </a>
                </div>
              ))}
            </div>

            <div className="p-5 bg-[#F5EEE4] border border-[#1F3D26]/10 rounded-sm space-y-2">
              <h3 className="text-sm font-serif font-bold text-[#1F3D26]">
                Reading Your EPUB Edition
              </h3>
              <p className="text-xs font-body text-[#1E2522]/75 leading-relaxed">
                Open the `.epub` file directly in Apple Books, Kobo, or Google Play Books. To read on a Kindle device or Kindle app, upload the `.epub` file through Amazon&apos;s official Send to Kindle page (amazon.com/sendtokindle).
              </p>
            </div>
          </div>
        )}

        {(state.status === 'missing' || state.status === 'error') && (
          <div className="p-8 sm:p-10 bg-white border border-[#C2613D]/30 rounded-sm shadow-lg space-y-6">
            <div className="flex items-start gap-3.5">
              <AlertCircle className="w-6 h-6 text-[#C2613D] shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h1 className="text-2xl sm:text-3xl font-serif text-[#1F3D26]">
                  Purchase Verification Required
                </h1>
                <p className="text-sm font-body text-[#1E2522]/80 leading-relaxed">
                  {state.errorMessage}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1F3D26]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-body text-[#1E2522]/70">
              <span>Need help accessing a completed digital book order?</span>
              <a
                href="mailto:hello@theconsciouscollective.ca?subject=The%20Patterns%20We%20Love%20By%20Digital%20Download"
                className="inline-flex items-center gap-1.5 font-bold text-[#C2613D] hover:text-[#1F3D26] transition-colors cursor-pointer"
              >
                <Mail size={14} />
                hello@theconsciouscollective.ca
              </a>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};
