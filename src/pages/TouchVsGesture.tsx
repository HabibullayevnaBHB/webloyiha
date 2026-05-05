import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Hand, Move, X, Heart, ArrowLeft } from 'lucide-react';
import { ToggleSwitch } from '../components/ToggleSwitch';
import { RippleButton } from '../components/RippleButton';
import { useNavigate } from 'react-router-dom';
export function TouchVsGesture() {
  const navigate = useNavigate();
  const [isGestureMode, setIsGestureMode] = useState(false);
  const [actionLog, setActionLog] = useState<string[]>([]);
  const logAction = (action: string) => {
    setActionLog((prev) => [action, ...prev].slice(0, 5));
  };
  // Gesture Card Logic
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-20, 20]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);
  // Fix: Move these transforms to the top level
  const likeOpacity = useTransform(x, [50, 150], [0, 1]);
  const rejectOpacity = useTransform(x, [-50, -150], [0, 1]);
  const [cards, setCards] = useState([1, 2, 3]);
  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.x > 100) {
      logAction('Swiped Right (Liked)');
      setCards((prev) => prev.slice(1));
    } else if (info.offset.x < -100) {
      logAction('Swiped Left (Rejected)');
      setCards((prev) => prev.slice(1));
    }
  };
  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto h-full flex flex-col">
      <button
        onClick={() => navigate('/demos')}
        className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-6 w-fit">
        
        <ArrowLeft size={16} /> Back to Demos
      </button>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Touch vs Gesture
          </h1>
          <p className="text-muted-foreground mt-2">
            Experience the difference between static taps and fluid gestures.
          </p>
        </div>

        <div className="bg-card border border-border p-2 rounded-2xl flex items-center gap-4 shadow-sm">
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-colors ${!isGestureMode ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}>
            
            <Hand size={18} />
            <span className="text-sm font-medium">Touch Mode</span>
          </div>
          <ToggleSwitch
            isOn={isGestureMode}
            onToggle={() => setIsGestureMode(!isGestureMode)} />
          
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-colors ${isGestureMode ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}>
            
            <Move size={18} />
            <span className="text-sm font-medium">Gesture Mode</span>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Interactive Area */}
        <div className="lg:col-span-2 bg-muted/30 rounded-3xl border border-border p-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[400px]">
          {!isGestureMode ?
          <div className="space-y-8 w-full max-w-md">
              <div className="bg-card border border-border rounded-2xl p-6 text-center shadow-sm">
                <h3 className="font-semibold mb-4">Standard Touch Targets</h3>
                <div className="flex justify-center gap-4">
                  <RippleButton
                  onClick={() => logAction('Tapped Primary Button')}>
                  
                    Tap Me
                  </RippleButton>
                  <RippleButton
                  variant="outline"
                  onClick={() => logAction('Tapped Secondary Button')}>
                  
                    Secondary
                  </RippleButton>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <h3 className="font-semibold mb-4 text-center">
                  List Item Actions
                </h3>
                <div className="space-y-3">
                  {[1, 2].map((i) =>
                <div
                  key={i}
                  className="flex items-center justify-between p-3 bg-muted rounded-xl">
                  
                      <span className="font-medium">Item {i}</span>
                      <div className="flex gap-2">
                        <button
                      onClick={() => logAction(`Clicked Edit Item ${i}`)}
                      className="p-2 bg-background rounded-lg text-sm font-medium hover:bg-primary/10 hover:text-primary transition-colors">
                      
                          Edit
                        </button>
                        <button
                      onClick={() => logAction(`Clicked Delete Item ${i}`)}
                      className="p-2 bg-background rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors">
                      
                          Delete
                        </button>
                      </div>
                    </div>
                )}
                </div>
              </div>
            </div> :

          <div className="relative w-full max-w-sm aspect-[3/4] flex items-center justify-center">
              {cards.length === 0 ?
            <div className="text-center text-muted-foreground">
                  <p>No more cards</p>
                  <button
                onClick={() => setCards([1, 2, 3])}
                className="mt-4 text-primary font-medium">
                
                    Reset
                  </button>
                </div> :

            cards.map((card, index) => {
              const isFront = index === 0;
              return (
                <motion.div
                  key={card}
                  style={{
                    x: isFront ? x : 0,
                    rotate: isFront ? rotate : 0,
                    opacity: isFront ? opacity : 1,
                    scale: isFront ? 1 : 1 - index * 0.05,
                    y: isFront ? 0 : index * 10,
                    zIndex: cards.length - index
                  }}
                  drag={isFront ? 'x' : false}
                  dragConstraints={{
                    left: 0,
                    right: 0
                  }}
                  onDragEnd={isFront ? handleDragEnd : undefined}
                  className="absolute inset-0 bg-card border border-border rounded-3xl shadow-xl flex flex-col overflow-hidden cursor-grab active:cursor-grabbing">
                  
                      <div className="flex-1 bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
                        <Move size={48} className="text-primary/50" />
                      </div>
                      <div className="p-6 bg-card">
                        <h3 className="text-xl font-bold mb-2">
                          Swipeable Card {card}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          Drag left to reject, right to like. Notice the fluid
                          momentum and physics.
                        </p>
                      </div>

                      {/* Visual indicators during drag */}
                      {isFront &&
                  <>
                          <motion.div
                      style={{
                        opacity: likeOpacity
                      }}
                      className="absolute top-8 right-8 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                      
                            <Heart size={24} />
                          </motion.div>
                          <motion.div
                      style={{
                        opacity: rejectOpacity
                      }}
                      className="absolute top-8 left-8 w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white">
                      
                            <X size={24} />
                          </motion.div>
                        </>
                  }
                    </motion.div>);

            })
            }
            </div>
          }
        </div>

        {/* Action Log Panel */}
        <div className="bg-card border border-border rounded-3xl p-6 flex flex-col">
          <h3 className="text-xl font-semibold mb-4">Interaction Log</h3>
          <div className="flex-1 bg-muted/50 rounded-xl p-4 overflow-hidden flex flex-col gap-2">
            {actionLog.length === 0 ?
            <p className="text-sm text-muted-foreground text-center mt-4">
                Interact with the demo to see logs
              </p> :

            actionLog.map((log, i) =>
            <motion.div
              key={`${log}-${i}`}
              initial={{
                opacity: 0,
                x: -10
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              className="text-sm font-mono bg-background p-2 rounded border border-border">
              
                  <span className="text-primary mr-2">{'>'}</span>
                  {log}
                </motion.div>
            )
            }
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <h4 className="font-medium mb-2 text-sm">Key Differences</h4>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Touch requires explicit buttons (uses screen space)</li>
              <li>• Gestures are hidden but feel more natural</li>
              <li>• Gestures require discoverability cues</li>
            </ul>
          </div>
        </div>
      </div>
    </div>);

}