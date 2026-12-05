"use client"

import { useCallback } from "react"
import type { CSSProperties, ComponentPropsWithoutRef } from "react"
import { join_classes } from "@/components/utils"

const VIEWBOX_SIZE = 192
const CENTER_Y = 96
const LINE_HEIGHT = 5.2
const BAR_WIDTH = 6.6
const LAUNCH_DURATION_MS = 1550

type WaveformBar = {
    id: string
    cx: number
    height: number
    delay_ms: number
}

const WAVEFORM_BARS: readonly WaveformBar[] = [
    { id: "bar_1", cx: 55, height: 34, delay_ms: 170 },
    { id: "bar_2", cx: 68, height: 60, delay_ms: 225 },
    { id: "bar_3", cx: 81, height: 94, delay_ms: 280 },
    { id: "bar_4", cx: 94, height: 79, delay_ms: 335 },
    { id: "bar_5", cx: 107, height: 58, delay_ms: 390 },
    { id: "bar_6", cx: 120, height: 34, delay_ms: 445 },
    { id: "bar_7", cx: 133, height: 24, delay_ms: 500 }
]

const LEFT_LINE = {
    x: 16,
    width: 39,
    delay_ms: 40,
    duration_ms: 360
} as const

const RIGHT_LINE = {
    x: 133,
    width: 43,
    delay_ms: 520,
    duration_ms: 420
} as const

function to_percent(value: number): string {
    return `${(value / VIEWBOX_SIZE) * 100}%`
}

type LaunchLogoProps = ComponentPropsWithoutRef<"div"> & {
    size?: number
}

function LaunchLogo({ size = 192, className = "", style, ...props }: LaunchLogoProps) {
    const line_top = to_percent(CENTER_Y - LINE_HEIGHT / 2)
    const line_height = to_percent(LINE_HEIGHT)
    const bar_width = to_percent(BAR_WIDTH)

    return (
        <div
            role="img"
            aria-label="Resona"
            className={join_classes("resona-launch-logo relative shrink-0", className)}
            style={{ width: size, height: size, ...style }}
            {...props}
        >
            <style>{`
                .resona-launch-logo {
                    will-change: transform;
                    backface-visibility: hidden;
                    animation: resona_logo_enter 0.95s cubic-bezier(0.16, 1, 0.3, 1) both;
                }
                .resona-gpu-layer {
                    position: absolute;
                    display: block;
                    overflow: visible;
                    will-change: transform, opacity;
                    backface-visibility: hidden;
                }
                .resona-lead-line {
                    transform-origin: left center;
                    animation-name: resona_line_in;
                    animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
                    animation-fill-mode: both;
                }
                .resona-wave-bar {
                    transform-origin: center center;
                    animation-name: resona_bar_resonate;
                    animation-duration: 0.64s;
                    animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
                    animation-fill-mode: both;
                }
                .resona-launch-overlay {
                    will-change: opacity;
                    animation: resona_overlay_exit 0.22s cubic-bezier(0.4, 0, 1, 1) 1.33s forwards;
                }

                @keyframes resona_logo_enter {
                    0% {
                        transform: scale3d(0.95, 0.95, 1);
                    }
                    100% {
                        transform: scale3d(1, 1, 1);
                    }
                }
                @keyframes resona_line_in {
                    0% {
                        opacity: 0;
                        transform: scale3d(0.02, 1, 1);
                    }
                    18% {
                        opacity: 1;
                    }
                    100% {
                        opacity: 1;
                        transform: scale3d(1, 1, 1);
                    }
                }
                @keyframes resona_bar_resonate {
                    0% {
                        opacity: 0;
                        transform: scale3d(1, 0.08, 1);
                    }
                    16% {
                        opacity: 1;
                    }
                    42% {
                        opacity: 1;
                        transform: scale3d(1, 1.18, 1);
                    }
                    68% {
                        opacity: 1;
                        transform: scale3d(1, 0.92, 1);
                    }
                    86% {
                        opacity: 1;
                        transform: scale3d(1, 1.03, 1);
                    }
                    100% {
                        opacity: 1;
                        transform: scale3d(1, 1, 1);
                    }
                }
                @keyframes resona_overlay_exit {
                    0% {
                        opacity: 1;
                    }
                    100% {
                        opacity: 0;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .resona-launch-logo {
                        animation: none;
                    }
                    .resona-lead-line,
                    .resona-wave-bar {
                        animation: resona_reduced_in 0.35s ease-out both;
                        animation-delay: 0ms !important;
                        animation-duration: 0.35s !important;
                    }
                    @keyframes resona_reduced_in {
                        0% {
                            opacity: 0;
                        }
                        100% {
                            opacity: 1;
                        }
                    }
                }
            `}</style>

            {/* Left Horizontal Signal Line */}
            <svg
                aria-hidden="true"
                viewBox={`0 0 ${LEFT_LINE.width} ${LINE_HEIGHT}`}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="resona-gpu-layer resona-lead-line"
                style={
                    {
                        left: to_percent(LEFT_LINE.x),
                        top: line_top,
                        width: to_percent(LEFT_LINE.width),
                        height: line_height,
                        animationDelay: `${LEFT_LINE.delay_ms}ms`,
                        animationDuration: `${LEFT_LINE.duration_ms}ms`
                    } as CSSProperties
                }
            >
                <rect width={LEFT_LINE.width} height={LINE_HEIGHT} rx={LINE_HEIGHT / 2} fill="currentColor" />
            </svg>

            {/* Seven Resonant Waveform Bars */}
            {WAVEFORM_BARS.map((bar) => (
                <svg
                    key={bar.id}
                    aria-hidden="true"
                    viewBox={`0 0 ${BAR_WIDTH} ${bar.height}`}
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="resona-gpu-layer resona-wave-bar"
                    style={
                        {
                            left: to_percent(bar.cx - BAR_WIDTH / 2),
                            top: to_percent(CENTER_Y - bar.height / 2),
                            width: bar_width,
                            height: to_percent(bar.height),
                            animationDelay: `${bar.delay_ms}ms`
                        } as CSSProperties
                    }
                >
                    <rect width={BAR_WIDTH} height={bar.height} rx={BAR_WIDTH / 2} fill="currentColor" />
                </svg>
            ))}

            {/* Right Horizontal Signal Line */}
            <svg
                aria-hidden="true"
                viewBox={`0 0 ${RIGHT_LINE.width} ${LINE_HEIGHT}`}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="resona-gpu-layer resona-lead-line"
                style={
                    {
                        left: to_percent(RIGHT_LINE.x),
                        top: line_top,
                        width: to_percent(RIGHT_LINE.width),
                        height: line_height,
                        animationDelay: `${RIGHT_LINE.delay_ms}ms`,
                        animationDuration: `${RIGHT_LINE.duration_ms}ms`
                    } as CSSProperties
                }
            >
                <rect width={RIGHT_LINE.width} height={LINE_HEIGHT} rx={LINE_HEIGHT / 2} fill="currentColor" />
            </svg>
        </div>
    )
}

export type LaunchAnimationProps = {
    className?: string
    on_finish?: () => void
}

function LaunchAnimation({ className, on_finish }: LaunchAnimationProps) {
    const attach_launch_timer = useCallback(
        (node: HTMLDivElement | null) => {
            if (!node) return
            const finish_timer = setTimeout(() => {
                on_finish?.()
            }, LAUNCH_DURATION_MS)

            return () => {
                clearTimeout(finish_timer)
            }
        },
        [on_finish]
    )

    return (
        <div
            ref={attach_launch_timer}
            className={join_classes(
                "resona-launch-overlay fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-black text-black dark:text-white overflow-hidden cursor-default",
                className
            )}
        >
            <LaunchLogo size={160} className="text-black dark:text-white" />
        </div>
    )
}

export { LaunchAnimation }
