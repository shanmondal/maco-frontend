'use client';
import { useState } from 'react';
import {
  Menu,
  Search,
  ChevronDown,
  ShieldQuestionMark,
  ClipboardPen,
  PhoneCallIcon,
  MailIcon,
  MailsIcon,
} from 'lucide-react';

import logo from '@/assets/logos/maco_logo.png';

import { navigation } from '@/data/navigation';

import Container from './Container';
import MegaMenu from './MegaMenu';

import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';

import { Sheet, SheetContent, SheetTrigger } from '@/shared/ui/sheet';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/ui/accordion';
import Image from 'next/image';

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const activeSections =
    navigation.find((item) => item.label === activeMenu)?.sections || [];

  return (
    <header className="sticky top-0 z-50 w-screen border-b border-slate-200 pl-15 bg-white">
      <div className="relative w-full  flex" onMouseLeave={() => setActiveMenu(null)} >
        <div className="flex h-20 items-center  gap-6  w-full ">
          {/* Logo */}
          <Image
            src={logo}
            alt="MACO"
            className="h-7 w-auto object-contain mr-10"
          />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <div
                key={item.label}
                onMouseEnter={() => setActiveMenu(item.label)}
              >
                <button
                  className={`
                      flex items-center gap-1
                      text-sm font-medium
                      transition-colors
                      cursor-pointer
                      ${
                        activeMenu === item.label
                          ? 'text-[#0066B3]'
                          : 'text-slate-700 hover:text-[#0066B3]'
                      }
                    `}
                >
                  {item.label}

                  {item.sections.length > 0 && <ChevronDown size={14} />}
                </button>
              </div>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="relative w-80">
              <Search
                className="
      absolute
      left-4
      top-1/2
      h-4
      w-4
      -translate-y-1/2
      text-slate-400
    "
              />

              <Input
                placeholder="Search products, brands or solutions..."
                className="
      h-11
      rounded-full
      border-slate-300
      pl-11
      pr-4
      shadow-sm
      transition-all
      duration-300
      focus:border-[#0066B3]
      focus:ring-[#0066B3]/20
    "
              />
            </div>
            <div className="px-5 w-68  ">
              <p className="flex items-center gap-2 font-semibold">
                <PhoneCallIcon size={16} className="text-orange-400" /> 1800 890
                6226
              </p>
              <p className="flex items-center gap-2 w-full font-semibold">
                <MailsIcon size={18} className="text-orange-400" />
                info@macocorporation.com
              </p>
            </div>
            <Button
              className="
    h-11
    rounded-full
    bg-[#0066B3]
    px-10
    font-semibold
    text-white
    shadow-md
    transition-all
    duration-300
    hover:bg-[#00579A]
    hover:shadow-lg
    cursor-pointer
  "
            >
              Enquire Now
              <ClipboardPen className="ml-2 h-4 w-4" />
              {/* <ShieldQuestionMark className="ml-2 h-4 w-4"/> */}
            </Button>
          </div>

          {/* Mobile */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-slate-200"
                >
                  <Menu />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-full max-w-sm p-0">
                <div className="flex h-full flex-col">
                  {/* Header */}
                  <div className="border-b border-slate-200 px-5 py-5">
                    <Image src={logo} alt="MACO" className="h-10 w-auto" />

                    <p className="mt-2 text-xs text-slate-500">
                      Building Relationships
                    </p>
                  </div>

                  {/* Search */}
                  <div className="relative w-full mt-5">
                    <Input
                      placeholder="Search products"
                      className="
      h-11
      rounded-full
      border-slate-300
      pl-11
      pr-4
      shadow-sm
      transition-all
      duration-300
      focus:border-[#0066B3]
      focus:ring-[#0066B3]/20
    "
                    />{' '}
                    <Search
                      className="
      absolute
      right-4
      top-1/2
      h-4
      w-4
      -translate-y-1/2
      text-slate-400
    "
                    />
                  </div>

                  {/* Menu */}
                  <div className="flex-1 overflow-y-auto px-5">
                    <Accordion type="single" collapsible className="w-full">
                      {navigation.map((item) => {
                        if (!item.sections.length) {
                          return (
                            <button
                              key={item.label}
                              className="
                      flex
                      w-full
                      items-center
                      justify-between
                      border-b
                      border-slate-100
                      py-4
                      text-left
                      font-medium
                      text-slate-800
                    "
                            >
                              {item.label}
                            </button>
                          );
                        }

                        return (
                          <AccordionItem
                            key={item.label}
                            value={item.label}
                            className="border-b border-slate-100"
                          >
                            <AccordionTrigger className="py-4 text-base font-semibold">
                              {item.label}
                            </AccordionTrigger>

                            <AccordionContent>
                              <div className="space-y-6 pb-4 pt-2">
                                {item.sections.map((section) => (
                                  <div key={section.title}>
                                    <h4
                                      className="
                              mb-3
                              text-xs
                              font-bold
                              uppercase
                              tracking-wider
                              text-[#0066B3]
                            "
                                    >
                                      {section.title}
                                    </h4>

                                    <div className="space-y-3">
                                      {section.links.map((link) => (
                                        <button
                                          key={link}
                                          className="
                                  block
                                  text-left
                                  text-sm
                                  text-slate-600
                                  transition-colors
                                  hover:text-[#0066B3]
                                "
                                        >
                                          {link}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        );
                      })}
                    </Accordion>
                  </div>

                  {/* Footer CTA */}
                  <div className="border-t border-slate-200 p-5 ">
                    <Button
                      className="
    h-11
     w-full
    rounded-full
    bg-[#0066B3]
    px-6
    font-semibold
    text-white
    shadow-md
    transition-all
    duration-300
    hover:bg-[#00579A]
    hover:shadow-lg
    cursor-pointer
  "
                    >
                      Enquire Now
                      <ClipboardPen className="ml-2 h-4 w-4" />
                      {/* <ShieldQuestionMark className="ml-2 h-4 w-4"/> */}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {activeSections.length > 0 && <MegaMenu sections={activeSections} />}
      </div>
    </header>
  );
}
