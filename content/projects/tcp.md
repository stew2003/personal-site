---
title: "TCP"
tech: "Rust"
description: "A TCP implementation in Rust on top of a virtual IP network, with sliding windows, retransmission, zero-window probing, and TCP Tahoe congestion control."
order: 4
image:
  src: "/projects/tcp/fast-retransmit.png"
  caption: "A fast retransmission in Wireshark: the receiver keeps acknowledging 4847296, and after three duplicate ACKs the sender resends that segment without waiting for its timer."
---

A from-scratch implementation of TCP in Rust, built with a partner on top of our own virtual IP layer. It exposes a socket API for listening, connecting, reading and writing, driven from a REPL, and transfers multi-megabyte files reliably over links that randomly drop packets.

## Design

Each connection is its own set of threads that talk over channels. A connection thread owns the state (sequence and acknowledgment numbers, the peer's window, and circular send and receive buffers) and spawns three helpers: a sender that transmits as much as the window and segment size allow, a retransmission thread that manages the timer, RTO estimation and backoff, and a zero-window prober. The socket objects the API hands out are thin handles that send requests to these threads and block until they complete.

Listening sockets work the same way, with a thread that queues completed three-way handshakes until they are accepted. Out-of-order segments are held and coalesced as soon as the gap is filled, so a single retransmission can acknowledge a large run of data at once.

## Congestion control

As a solo extension, I added TCP Tahoe: slow start, congestion avoidance once the window passes the threshold, and fast retransmit after three duplicate ACKs. It sits behind a small interface so other algorithms, like Reno, could be dropped in later.

The difference shows most at high loss. With 10% of packets dropped and no congestion control, the sender keeps the whole advertised window in flight. With Tahoe on, it backs off and keeps far fewer bytes in flight, even when the receiver has plenty of window to offer.

## Testing

We verified behavior by sending large files, from a 2 MB script to the complete works of Shakespeare, across lossy links and annotating the Wireshark captures: handshake, acknowledgments, retransmissions and teardown.
