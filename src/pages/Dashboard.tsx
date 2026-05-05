import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Activity, CreditCard, ArrowUpRight, Heart } from 'lucide-react';
import { AnimatedCard } from '../components/AnimatedCard';
import { StatCounter } from '../components/StatCounter';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { ToggleSwitch } from '../components/ToggleSwitch';
export function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [realtimeEnabled, setRealtimeEnabled] = useState(true);
  const [likes, setLikes] = useState<Record<number, boolean>>({});
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  const handleLike = (id: number) => {
    setLikes((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };
  const stats = [
  {
    title: 'Total Users',
    value: 12450,
    icon: Users,
    prefix: ''
  },
  {
    title: 'Active Sessions',
    value: 842,
    icon: Activity,
    prefix: ''
  },
  {
    title: 'Revenue',
    value: 45231,
    icon: CreditCard,
    prefix: '$'
  }];

  const activities = [
  {
    id: 1,
    user: 'Sarah Jenkins',
    action: 'completed onboarding',
    time: '2 mins ago'
  },
  {
    id: 2,
    user: 'Mike Ross',
    action: 'upgraded to Pro',
    time: '15 mins ago'
  },
  {
    id: 3,
    user: 'Elena Gilbert',
    action: 'liked your post',
    time: '1 hour ago'
  },
  {
    id: 4,
    user: 'David Chen',
    action: 'commented on project',
    time: '3 hours ago'
  }];

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, here's what's happening.
          </p>
        </div>
        <div className="flex items-center gap-4 bg-card border border-border px-4 py-2 rounded-xl">
          <ToggleSwitch
            isOn={realtimeEnabled}
            onToggle={() => setRealtimeEnabled(!realtimeEnabled)}
            label="Real-time updates" />
          
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) =>
        <AnimatedCard key={index} delay={index * 0.1} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-muted-foreground">
                {stat.title}
              </h3>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <stat.icon size={20} />
              </div>
            </div>
            <div className="text-3xl font-bold">
              {isLoading ?
            <SkeletonLoader className="h-9 w-24" /> :

            <StatCounter value={stat.value} prefix={stat.prefix} />
            }
            </div>
            <div className="mt-2 flex items-center text-sm text-green-500 font-medium">
              <ArrowUpRight size={16} className="mr-1" />
              <span>+12.5% from last month</span>
            </div>
          </AnimatedCard>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <AnimatedCard delay={0.3} className="lg:col-span-2 p-6">
          <h3 className="text-xl font-semibold mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {isLoading ?
            Array.from({
              length: 4
            }).map((_, i) =>
            <div key={i} className="flex items-center gap-4">
                    <SkeletonLoader className="w-10 h-10 rounded-full" />
                    <div className="space-y-2 flex-1">
                      <SkeletonLoader className="h-4 w-1/3" />
                      <SkeletonLoader className="h-3 w-1/4" />
                    </div>
                  </div>
            ) :
            activities.map((activity, i) =>
            <motion.div
              key={activity.id}
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: 0.4 + i * 0.1
              }}
              className="flex items-center justify-between group">
              
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-medium text-muted-foreground">
                        {activity.user.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-sm">
                          {activity.user}{' '}
                          <span className="text-muted-foreground font-normal">
                            {activity.action}
                          </span>
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {activity.time}
                        </p>
                      </div>
                    </div>

                    <button
                onClick={() => handleLike(activity.id)}
                className="p-2 rounded-full hover:bg-muted transition-colors relative">
                
                      <AnimatePresence>
                        {likes[activity.id] &&
                  <motion.div
                    initial={{
                      scale: 0,
                      opacity: 1
                    }}
                    animate={{
                      scale: 2,
                      opacity: 0
                    }}
                    exit={{
                      opacity: 0
                    }}
                    className="absolute inset-0 bg-red-500 rounded-full" />

                  }
                      </AnimatePresence>
                      <Heart
                  size={18}
                  className={`relative z-10 transition-colors ${likes[activity.id] ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
                
                    </button>
                  </motion.div>
            )}
          </div>
        </AnimatedCard>

        <AnimatedCard
          delay={0.4}
          className="p-6 bg-gradient-to-br from-primary to-blue-600 text-white border-none">
          
          <h3 className="text-xl font-semibold mb-2 text-white">
            Upgrade to Pro
          </h3>
          <p className="text-blue-100 text-sm mb-6">
            Unlock advanced analytics, custom gestures, and offline PWA support.
          </p>

          <div className="space-y-4 mb-8">
            {[
            'Unlimited projects',
            'Advanced animations',
            'Priority support'].
            map((feature, i) =>
            <div
              key={i}
              className="flex items-center gap-2 text-sm text-blue-50">
              
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  ✓
                </div>
                {feature}
              </div>
            )}
          </div>

          <button className="w-full py-3 bg-white text-primary font-semibold rounded-xl hover:bg-blue-50 transition-colors active:scale-95 transform duration-200">
            Upgrade Now
          </button>
        </AnimatedCard>
      </div>
    </div>);

}