"use client";
import { motion } from "motion/react";
import { Card } from "./ui/card";
import {
  Globe,
  Sparkles,
  Zap,
  Coins,
  Users,
  Share2,
  MessageCircle,
  Video,
  Blocks,
} from "lucide-react";

export default function FeaturesSection() {
  return (
    <section id="features">
      <div className="py-24">
        <div className="mx-auto w-full max-w-3xl px-6">
          <motion.h2
            initial={{ opacity: 0, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-foreground text-balance text-3xl font-semibold md:text-4xl"
          >
            <span className="text-muted-foreground">
              Spin Up Powerful DeFi Tools in Seconds
            </span>{" "}
            No Code Required
          </motion.h2>
          <div className="mt-12 grid gap-12 sm:grid-cols-2">
            <div className="col-span-full space-y-4">
              <Card className="overflow-hidden px-6 sm:col-span-2">
                <motion.div
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="mask-b-from-75% mx-auto -mt-2 max-w-sm px-2 pt-8"
                >
                  <InstantDeFiIllustration />
                </motion.div>
              </Card>
              <div className="max-w-md sm:col-span-3">
                <motion.h3 className="text-foreground text-lg font-semibold">
                  Instant DeFi App Templates. Click & Go Live.
                </motion.h3>
                <motion.p className="text-muted-foreground mt-3 text-balance">
                  Pre-built swap widgets, yield dashboards, token airdrops, and
                  DAO voting interfaces. Deploy in one click.
                </motion.p>
              </div>
            </div>
            <div className="grid grid-rows-[1fr_auto] space-y-4">
              <Card className="p-6">
                <motion.div
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <LiveCollabIllustration />
                </motion.div>
              </Card>
              <div>
                <h3 className="text-foreground text-lg font-semibold">
                  Live Collaboration. Hack Mode Enabled.
                </h3>
                <p className="text-muted-foreground mt-3 text-balance">
                  Invite teammates to build together with integrated video chat
                  and real-time editing.
                </p>
              </div>
            </div>
            <div className="grid grid-rows-[1fr_auto] space-y-4">
              <Card className="overflow-hidden p-6">
                <motion.div
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <SocialDeployIllustration />
                </motion.div>
              </Card>
              <div>
                <h3 className="text-foreground text-lg font-semibold">
                  Share Everywhere. Go Viral Instantly.
                </h3>
                <p className="text-muted-foreground mt-3 text-balance">
                  Deploy as Telegram bots, share to Discord, or embed anywhere.
                  Built for social Web3.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const InstantDeFiIllustration = () => {
  return (
    <Card
      aria-hidden
      className="p-4 transition-transform duration-200 group-hover:translate-y-0"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="bg-foreground/5 flex size-8 items-center justify-center rounded-lg border">
          <Coins className="size-4 text-foreground/60" />
        </div>
        <div>
          <div className="text-sm font-medium">DeFi Template Gallery</div>
          <div className="text-muted-foreground text-xs">Ready to deploy</div>
        </div>
      </div>

      <div className="mb-4 flex gap-4 text-muted-foreground">
        <div className="flex items-center gap-1">
          <Zap className="size-3" />
          <span className="text-xs">12 templates</span>
        </div>
        <div className="flex items-center gap-1">
          <Users className="size-3" />
          <span className="text-xs">2.4k users</span>
        </div>
        <div className="flex items-center gap-1">
          <Share2 className="size-3" />
          <span className="text-xs">890 shared</span>
        </div>
      </div>

      <div className="bg-foreground/5 rounded-lg p-3 space-y-2 border">
        <div className="text-muted-foreground text-xs font-medium mb-2">
          Popular Templates
        </div>
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="bg-foreground/20 size-1.5 rounded-full"></div>
            <span>Swap Widget</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="bg-foreground/20 size-1.5 rounded-full"></div>
            <span>Token Airdropper</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="bg-foreground/20 size-1.5 rounded-full"></div>
            <span>DAO Voting Panel</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="bg-foreground/20 size-1.5 rounded-full"></div>
            <span>Yield Dashboard</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex justify-center">
        <div className="bg-foreground/10 text-foreground/80 px-2 py-1 rounded-full text-xs font-medium border">
          Deploy in 1 Click
        </div>
      </div>
    </Card>
  );
};

const LiveCollabIllustration = () => {
  return (
    <Card aria-hidden className="p-4">
      <div className="mb-4 flex justify-center">
        <div className="bg-foreground/10 flex size-10 items-center justify-center rounded-full border">
          <Video className="size-5 text-foreground/60" />
        </div>
      </div>

      <div className="mb-4 text-center">
        <div className="text-sm font-medium">Live Hack Session</div>
        <div className="text-muted-foreground text-xs flex items-center justify-center gap-1 mt-1">
          <div className="bg-foreground/40 size-1.5 rounded-full"></div>3
          builders online
        </div>
      </div>

      {/* Active Features */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="bg-foreground/5 flex size-6 items-center justify-center rounded-lg border">
            <Video className="size-3 text-foreground/60" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-medium text-foreground/80">
              Video Chat
            </div>
            <div className="bg-foreground/10 h-1 rounded-full mt-1">
              <div className="bg-foreground/40 h-full w-full rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-foreground/5 flex size-6 items-center justify-center rounded-lg border">
            <Blocks className="size-3 text-foreground/60" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-medium text-foreground/80">
              Real-time Editing
            </div>
            <div className="bg-foreground/10 h-1 rounded-full mt-1">
              <div className="bg-foreground/40 h-full w-3/4 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-foreground/5 flex size-6 items-center justify-center rounded-lg border">
            <Share2 className="size-3 text-foreground/60" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-medium text-foreground/80">
              Screen Share
            </div>
            <div className="bg-foreground/10 h-1 rounded-full mt-1">
              <div className="bg-foreground/40 h-full w-1/2 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Indicator */}
      <div className="mt-4 text-center">
        <div className="text-muted-foreground text-xs">
          Building DeFi magic together...
        </div>
      </div>
    </Card>
  );
};

const SocialDeployIllustration = () => {
  return (
    <div aria-hidden className="relative">
      {/* Main Deploy Hub */}
      <Card className="p-4">
        <div className="mb-3 flex items-center justify-center">
          <div className="bg-foreground/10 flex size-8 items-center justify-center rounded-full border">
            <Share2 className="size-4 text-foreground/60" />
          </div>
        </div>

        <div className="text-center mb-4">
          <div className="text-sm font-medium">Social Deployment</div>
          <div className="text-muted-foreground text-xs">Share & Go Viral</div>
        </div>

        {/* Deployment Channels */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-foreground/5 rounded-lg p-2 text-center border">
            <MessageCircle className="size-3 mx-auto mb-1 text-foreground/60" />
            <div className="text-xs font-medium text-muted-foreground">
              Telegram
            </div>
          </div>
          <div className="bg-foreground/5 rounded-lg p-2 text-center border">
            <Users className="size-3 mx-auto mb-1 text-foreground/60" />
            <div className="text-xs font-medium text-muted-foreground">
              Discord
            </div>
          </div>
          <div className="bg-foreground/5 rounded-lg p-2 text-center border">
            <Globe className="size-3 mx-auto mb-1 text-foreground/60" />
            <div className="text-xs font-medium text-muted-foreground">
              Web Embed
            </div>
          </div>
          <div className="bg-foreground/5 rounded-lg p-2 text-center border">
            <Sparkles className="size-3 mx-auto mb-1 text-foreground/60" />
            <div className="text-xs font-medium text-muted-foreground">
              Farcaster
            </div>
          </div>
        </div>
      </Card>

      {/* Connection Lines */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="bg-foreground/10 h-px w-full"></div>
      </div>
    </div>
  );
};
