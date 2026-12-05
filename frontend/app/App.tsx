import { useState } from "react"
import { Music, Mic } from "lucide-react"
import { Badge, ViewSwitcher } from "@/components"
import type { View } from "@/components"
import { LaunchAnimation, PitchView, LyricsView } from "@/blocks"
type ActiveView = "pitch" | "sing"

export default function App() {
    const [show_launch_animation, set_show_launch_animation] = useState(true)

    const views: View<ActiveView>[] = [
        {
            id: "pitch",
            icon: <Mic className="size-5" />,
            native_icon: "mic.fill",
            label: "Pitch",
            content: <PitchView />,
            keep_alive: true
        },
        {
            id: "sing",
            icon: <Music className="size-5" />,
            native_icon: "music.note",
            label: "Sing",
            content: <LyricsView />,
            keep_alive: true
        }
    ]

    return (
        <>
            <div
                {...(show_launch_animation ? { inert: true } : {})}
                className="min-h-screen bg-white text-black dark:bg-black dark:text-white flex flex-col items-center justify-start pt-4 sm:pt-6 md:pt-8 pb-24 font-sans antialiased"
            >
                <div className="w-full flex flex-col gap-5">
                    {/* Header */}
                    <header className="flex items-center justify-between mx-4 sm:mx-6 md:mx-8 pb-3 border-b border-black/10 dark:border-white/10">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-bold">
                                <Music className="w-4 h-4" />
                            </div>
                            <div>
                                <h1 className="text-base font-bold tracking-tight text-black dark:text-white">
                                    Resona
                                </h1>
                                <p className="text-xs text-black/40 dark:text-white/40">Karaoke & Pitch Studio</p>
                            </div>
                        </div>
                        <Badge tone="subtle" mono className="border border-black/10 dark:border-white/10">
                            MVP v0.1
                        </Badge>
                    </header>

                    {/* View Switcher: Pitch Studio vs Karaoke Sing */}

                    <ViewSwitcher<ActiveView>
                        id="main-view-switcher"
                        toolbar_layout="bottom-floating"
                        toolbar_hidden={show_launch_animation}
                        views={views}
                        default_active_view_id="pitch"
                        keep_alive_default={true}
                    />
                </div>
            </div>

            {show_launch_animation && <LaunchAnimation on_finish={() => set_show_launch_animation(false)} />}
        </>
    )
}
