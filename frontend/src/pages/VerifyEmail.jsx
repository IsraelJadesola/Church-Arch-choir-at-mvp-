import { useEffect, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { api } from '../lib/api';
import { CheckCircle2, XCircle, Loader2, Music } from 'lucide-react';

export default function VerifyEmail() {
  const { token } = useParams();
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email');

  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('Verifying your email address...');

  useEffect(() => {
    api('/auth/verify-email', {
      method: 'POST',
      body: JSON.stringify({ email, token })
    })
      .then((res) => {
        setStatus('success');
        setMessage(res.message || 'Email verified! Waiting for Director approval.');
      })
      .catch((err) => {
        setStatus('error');
        setMessage(err.message || 'Verification failed or link expired.');
      });
  }, [email, token]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B132B] via-[#132043] to-[#1C2E59] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center shadow-2xl text-white">
        <div className="w-12 h-12 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400 mx-auto mb-4">
          <Music className="w-6 h-6" />
        </div>

        <h1 className="text-xl font-bold mb-2">Email Verification</h1>

        <div className="my-6 flex flex-col items-center gap-3">
          {status === 'loading' && (
            <Loader2 className="w-10 h-10 text-amber-400 animate-spin" />
          )}
          {status === 'success' && (
            <CheckCircle2 className="w-12 h-12 text-emerald-400" />
          )}
          {status === 'error' && (
            <XCircle className="w-12 h-12 text-rose-400" />
          )}
          <p className="text-sm text-slate-300 leading-relaxed">{message}</p>
        </div>

        <Link
          to="/login"
          className="inline-block w-full bg-amber-400 hover:bg-amber-300 text-[#0B132B] font-bold py-2.5 px-4 rounded-xl text-sm transition-colors"
        >
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}