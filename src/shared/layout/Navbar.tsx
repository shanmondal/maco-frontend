'use client';
import { useState } from 'react';
import {
  Menu, ChevronDown, ClipboardPen, PhoneCallIcon, MailsIcon,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

import logo from '@/assets/logos/maco_logo.png';
import { navigation } from '@/data/navigation';
import MegaMenu from './MegaMenu';
import NavSearch from './NavSearch';
import { Button } from '@/shared/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/shared/ui/sheet';
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from '@/shared/ui/accordion';

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white">
      <div
        className="flex h-16 items-center gap-4 px-6  xl:px-5"
        onMouseLeave={() => setActiveMenu(null)}
      >
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image src={logo} alt="MACO" className="h-7 w-auto object-contain xl:mr-2" />
        </Link>

        {/* Desktop Nav — each item is position:relative so dropdown anchors to it */}
        <nav className="hidden lg:flex lg:justify-around items-center  flex-1  lg:px-10 xl:bg-white">
          {navigation.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setActiveMenu(item.label)}
            >
              <Link
                href={item.href ?? '#'}
                className={`
                  flex items-center gap-1 text-sm font-medium whitespace-nowrap
                  transition-colors cursor-pointer
                  ${activeMenu === item.label
                    ? 'text-[#0066B3]  border-b-2 border-[#F58220] pb-1'
                    : 'text-slate-700 hover:text-[#0066B3] '}
                `}
              >
                {item.label}
                {item.sections.length > 0 && <ChevronDown size={13} />}
              </Link>

              {/* Dropdown anchored directly under this nav item */}
              {activeMenu === item.label && item.sections.length > 0 && (
                <MegaMenu sections={item.sections} />
              )}
            </div>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0 ml-auto">
          {/* Controlled Search */}
          <NavSearch className="w-64 xl:w-64" />

          {/* Contact info */}
          <div className="border-l border-slate-200 pl-3 leading-tight shrink-0">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <PhoneCallIcon size={13} className="text-[#0066B3]" />
              1800 890 6226
            </p>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mt-0.5">
              <MailsIcon size={13} className="text-[#0066B3]" />
              info@macocorporation.com
            </p>
          </div>

          {/* CTA */}
          <Button asChild className="h-9 rounded-full bg-[#0066B3] px-5 text-sm font-semibold text-white shadow hover:bg-[#00579A] shrink-0">
            <Link href="/contact#contact-main">
              Enquire Now
              <ClipboardPen className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Mobile hamburger */}
        <div className="lg:hidden ml-auto">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="border-slate-200">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm p-0">
              <div className="flex h-full flex-col">
                <div className="border-b border-slate-200 px-5 py-5">
                  <Image src={logo} alt="MACO" className="h-8 w-auto" />
                  <p className="mt-1 text-xs text-slate-500">Building Relationships</p>
                </div>
                <NavSearch className="px-5 pt-4" onSelectCallback={() => setMobileOpen(false)} />
                <div className="flex-1 overflow-y-auto px-5 mt-2">
                  <Accordion type="single" collapsible className="w-full">
                    {navigation.map((item) => {
                      if (!item.sections.length) {
                        return (
                          <Link
                            key={item.label}
                            href={item.href ?? '#'}
                            className="flex w-full items-center justify-between border-b border-slate-100 py-4 text-left font-medium text-slate-800"
                          >
                            {item.label}
                          </Link>
                        );
                      }
                      return (
                        <AccordionItem key={item.label} value={item.label} className="border-b border-slate-100">
                          <AccordionTrigger className="py-4 text-sm font-semibold">
                            {item.label}
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-5 pb-4 pt-2">
                              {item.sections.map((section) => (
                                <div key={section.title}>
                                  <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0066B3]">
                                    {section.title}
                                  </h4>
                                  <div className="space-y-2">
                                    {section.links.map((link) => (
                                      <Link
                                        key={link.href}
                                        href={link.href}
                                        className="block text-left text-sm text-slate-600 hover:text-[#0066B3]"
                                        onClick={() => setMobileOpen(false)}
                                      >
                                        {link.title}
                                      </Link>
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
                <div className="border-t border-slate-200 p-5">
                  <Button asChild className="h-10 w-full rounded-full bg-[#0066B3] font-semibold text-white hover:bg-[#00579A]">
                    <Link href="/contact#contact-main" onClick={() => setMobileOpen(false)}>
                      Enquire Now <ClipboardPen className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}