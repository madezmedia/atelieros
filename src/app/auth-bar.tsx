"use client";

import { UserButton, SignInButton, Show } from "@clerk/nextjs";

/**
 * Client component that renders auth controls in the sidebar.
 * Uses Clerk `<Show>` control components instead of `useUser()`
 * to match Clerk v7/v8 spec.
 */
export function AuthBar() {
  return (
    <div className="px-5 py-4 border-t border-chrome/10 space-y-3">
      {/* ── Loading state ──────────────────────────────────── */}
      <Show
        when="signed-out"
        fallback={
          /* Signed-in branch */
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UserButton
                appearance={{
                  elements: {
                    userButtonAvatarBox: "w-6 h-6",
                    userButtonPopoverCard:
                      "bg-surface border border-chrome/20 shadow-2xl",
                  },
                }}
              />
              <span className="text-[11px] text-chrome/60">Account</span>
            </div>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-magenta pulse-magenta" />
          </div>
        }
      >
        {/* Signed-out branch */}
        <SignInButton mode="modal">
          <button className="w-full text-xs font-medium text-chrome/60 hover:text-chrome hover:bg-surface-raised/50 transition-all py-2 rounded-lg border border-chrome/10 hover:border-chrome/20">
            Sign In
          </button>
        </SignInButton>
        <div className="flex items-center gap-2 text-xs text-chrome/40">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-chrome/30" />
          Muse offline · sign in to activate
        </div>
      </Show>
    </div>
  );
}
