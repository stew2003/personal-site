---
title: "Weenix"
tech: "C"
description: "A Unix-like operating system kernel for x86-64, built up piece by piece from processes and threads to drivers, file systems and virtual memory, until it boots to a shell and runs user programs."
order: 3
links:
  - label: "Read about Weenix"
    href: "https://github.com/brown-cs1690/handout/wiki"
---

Weenix is the teaching kernel from Brown's operating systems course (CS1690), originally written by the course's TAs and modeled on early versions of Unix. Students start from a skeleton that can barely boot and implement the core of the kernel themselves, one subsystem at a time, until it runs as a complete operating system in QEMU.

## Processes and threads

The foundation: creating and destroying processes and kernel threads, the scheduler and context switching, waiting on and reaping children, cancellation, and the mutexes and wait queues everything else is built on. The kernel is single-processor and non-preemptive, so getting the sleep and wakeup logic right is most of the work.

## Drivers

Device drivers for the terminals (including the line discipline that handles echoing, backspace and line buffering), the SATA disk, and the /dev/null and /dev/zero memory devices.

## File systems

The virtual file system layer, which gives the kernel one interface to every file system: path resolution, file descriptors, and system calls like open, read, write, mkdir, link and rename. Underneath it, S5FS, a disk file system based on the original Unix file system, with inodes, indirect blocks, a free block list, directories and sparse files, so data persists across reboots.

## Virtual memory

The last piece turns Weenix into a full operating system: per-process address spaces, a page fault handler, anonymous and shadow memory objects for copy-on-write, fork, mmap, munmap and brk. With it in place, Weenix boots into userland, starts a shell on each terminal, and runs programs like ls, ed and a fork bomb.
