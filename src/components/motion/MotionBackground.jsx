import React, { useMemo } from "react";
import { useReducedMotion } from "framer-motion";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const clinicCrossDrawer = {
  draw: ({ context, radius }) => {
    const arm = radius * 0.48;
    const length = radius * 1.75;

    context.rect(-arm / 2, -length / 2, arm, length);
    context.rect(-length / 2, -arm / 2, length, arm);
  },
  getSidesCount: () => 4
};

const softDotDrawer = {
  draw: ({ context, radius }) => {
    context.arc(0, 0, radius, 0, Math.PI * 2);
  },
  getSidesCount: () => 12
};

const initParticles = async (engine) => {
  await loadSlim(engine);

  engine.pluginManager.addShape(["clinicCross"], () => Promise.resolve(clinicCrossDrawer));
  engine.pluginManager.addShape(["softDot"], () => Promise.resolve(softDotDrawer));
};

export function MotionBackground() {
  const shouldReduceMotion = useReducedMotion();

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: "transparent" } },
      detectRetina: true,
      fpsLimit: 45,
      pauseOnBlur: true,
      pauseOnOutsideViewport: true,
      interactivity: {
        detectsOn: "canvas",
        events: {
          onHover: {
            enable: false
          },
          onClick: {
            enable: false
          },
          resize: {
            enable: true
          }
        }
      },
      particles: {
        number: {
          value: shouldReduceMotion ? 28 : 92,
          density: {
            enable: true,
            width: 1200,
            height: 900
          }
        },
        color: {
          value: ["#F5D5BF", "#E7BFA8", "#D9B294", "#B88970", "#80513D", "#6D1600", "#584541"]
        },
        shape: {
          type: ["clinicCross", "softDot", "circle"]
        },
        opacity: {
          value: {
            min: 0.26,
            max: 0.58
          },
          animation: {
            enable: true,
            speed: shouldReduceMotion ? 0.06 : 0.12,
            minimumValue: 0.18,
            sync: false
          }
        },
        size: {
          value: {
            min: 4,
            max: 13
          },
          animation: {
            enable: true,
            speed: shouldReduceMotion ? 0.06 : 0.16,
            minimumValue: 2.8,
            sync: false
          }
        },
        links: {
          enable: false
        },
        move: {
          enable: true,
          speed: shouldReduceMotion ? 0.025 : 0.055,
          direction: "none",
          random: false,
          straight: false,
          decay: 0,
          outModes: {
            default: "bounce"
          }
        }
      }
    }),
    [shouldReduceMotion]
  );

  return (
    <div className="motion-background" aria-hidden="true">
      <span className="particles-soft-wash" />
      <ParticlesProvider init={initParticles}>
        <Particles className="tsparticles-canvas" id="sculptmd-tsparticles" options={options} />
      </ParticlesProvider>
    </div>
  );
}
