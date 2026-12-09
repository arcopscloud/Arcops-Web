"use client";
import React, { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useOutsideClick } from '@/hooks/use-outside-click'
import { X } from 'lucide-react'

export interface BentoGridProps {
    items: {
        id: string | number
        title: string
        subtitle?: string
        description?: string
        content: React.ReactNode
        icon?: React.ReactNode
        previewGraphic?: React.ReactNode
        image?: string
        className?: string
        href?: string
    }[]
}

export default function ExpandableBentoGrid({ items }: BentoGridProps) {
    const [active, setActive] = useState<(typeof items)[number] | boolean | null>(null)
    const ref = useRef<HTMLDivElement>(null)
    const id = useId()

    useEffect(() => {
        function onKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setActive(false)
            }
        }

        if (active && typeof active === 'object') {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'auto'
        }

        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [active])

    useOutsideClick(ref, () => setActive(null))

    return (
        <>
            <AnimatePresence>
                {active && typeof active === 'object' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 h-full w-full z-[10000]"
                    />
                )}
            </AnimatePresence>
            <AnimatePresence>
                {active && typeof active === 'object' ? (
                    <div className=" fixed inset-0 top-16 grid place-items-center z-[10001] ">
                        <motion.button
                            key={`button-${active.id}-${id}`}
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, transition: { duration: 0.05 } }}
                            className="flex absolute top-2 right-2 md:right-10 lg:hidden items-center justify-center bg-zinc-800 rounded-full h-6 w-6"
                            onClick={() => setActive(null)}
                        >
                            <X className="h-4 w-4 text-white" />
                            
                        </motion.button>
                        <motion.div
                            layoutId={`card-${active.id}-${id}`}
                            ref={ref}
                            className="w-full max-w-[640px] h-full md:h-fit md:max-h-[90%] flex flex-col bg-[#0c0c10] border border-zinc-800 rounded-lg overflow-hidden shadow-2xl relative"
                        >
                            <motion.div layoutId={`image-${active.id}-${id}`}>
                                <div className="w-full h-44 sm:h-52 bg-olive-950 border-b border-zinc-800 flex items-center justify-center relative overflow-hidden">
                                    {typeof active === 'object' && active.image ? (
                                        <img
                                            src={active.image}
                                            alt={active.title}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : typeof active === 'object' && active.previewGraphic ? (
                                        <div className="relative z-10 w-full h-full flex items-center justify-center p-3.5 sm:p-5">
                                            {active.previewGraphic}
                                        </div>
                                    ) : (
                                        <div className="relative z-10 flex flex-col items-center justify-center gap-2">
                                            <div className="size-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-200 shadow-md">
                                                {typeof active === 'object' ? active.icon : null}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </motion.div>

                            <div>
                                <div className="flex justify-between p-4 sm:p-5 items-center border-b border-zinc-800/60">
                                    <div className="pr-3">
                                        <motion.h3
                                            initial={{ opacity: 0, y: 4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 4 }}
                                            transition={{ duration: 0.2 }}
                                            className="font-bold text-white text-base sm:text-lg leading-tight"
                                        >
                                            {typeof active === 'object' ? active.title : null}
                                        </motion.h3>
                                        <motion.p
                                            initial={{ opacity: 0, y: 4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 4 }}
                                            transition={{ duration: 0.2, delay: 0.05 }}
                                            className="text-zinc-400 text-xs sm:text-sm mt-0.5 leading-snug"
                                        >
                                            {typeof active === 'object' ? active.description : null}
                                        </motion.p>
                                    </div>

                                    <motion.a
                                        layoutId={`button-${active.id}-${id}`}
                                        href={typeof active === 'object' && active.href ? active.href : '#'}
                                        target="_self"
                                        className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#7950ee] hover:bg-[#6940de] text-white transition-colors shrink-0 cursor-pointer"
                                    >
                                        Visit
                                    </motion.a>
                                </div>

                                <div className="p-4 sm:p-5 flex justify-center mx-auto overflow-auto">
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="text-zinc-300 text-xs sm:text-sm w-full flex flex-col items-start gap-4 [scrollbar-width:none] [-ms-overflow-style:none]"
                                    >
                                        {typeof active === 'object' ? active.content : null}
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                ) : null}
            </AnimatePresence>
            <ul className="max-w-4xl mx-auto w-full gap-3 sm:gap-4 grid grid-cols-1 sm:grid-cols-2 items-start">
                {items.map((item) => (
                    <motion.div
                        layoutId={`card-${item.id}-${id}`}
                        key={item.id}
                        onClick={() => setActive(item)}
                        className="p-4 sm:p-5 flex items-center justify-between hover:bg-zinc-900 rounded-lg cursor-pointer bg-[#0c0c10] border border-zinc-800 transition-colors"
                    >
                        <div className="flex gap-3.5 flex-row items-center w-full">
                            <motion.div layoutId={`image-${item.id}-${id}`}>
                                <div className="size-11 rounded-lg bg-olive-950 border border-zinc-800 flex items-center justify-center text-zinc-100 p-2 shrink-0">
                                    {item.icon}
                                </div>
                            </motion.div>
                            <div className="min-w-0 flex-1">
                                <h3 className="font-semibold text-white text-left text-sm sm:text-base leading-tight truncate">
                                    {item.title}
                                </h3>
                                <p className="text-zinc-400 text-left text-xs mt-0.5 leading-snug line-clamp-1">
                                    {item.subtitle}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </ul>
        </>
    )
}
