'use client';

import { ArrowUpRight, BookOpen } from 'lucide-react';
import { projectsData } from '@/data/projects';

// Published results from Table 2 of Xu et al., NeurIPS 2022.
const source = 'https://papers.nips.cc/paper/2022/file/fbb10d319d44f8c3b4720873e4177c65-Paper-Conference.pdf#page=6';
const results = [
  { model: 'ViTPose-B', classic: 75.8, simple: 75.5 },
  { model: 'ResNet-50', classic: 71.8, simple: 53.1 },
];

export function Research() {
  const study = projectsData.find(project => project.id === 'vitpose');
  if (!study) return null;

  return (
    <section id="research" className="wrap content-section study" aria-labelledby="research-title">
      <h2 id="research-title" className="section-title" data-assemble><BookOpen aria-hidden /> Research</h2>
      <article className="study-layout">
        <div data-assemble>
          <p className="eyebrow">Paper review · Computer vision</p>
          <h3>{study.title}</h3>
          <p className="study-question">
            How much does a pose estimator rely on its decoder to locate joints?
            Xu et al. tested a transformer and a convolutional network with two different
            decoders on the MS COCO validation set. Each model predicts 17 body keypoints.
          </p>
          <a className="study-link" href={source} target="_blank" rel="noopener noreferrer">
            Read the original paper <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
        <figure data-assemble>
          <figcaption>Published results · Xu et al., NeurIPS 2022, Table 2</figcaption>
          <table>
            <caption className="sr-only">Average precision by backbone and decoder on MS COCO validation</caption>
            <thead>
              <tr><th scope="col">Backbone</th><th scope="col">Classic decoder</th><th scope="col">Simple decoder</th></tr>
            </thead>
            <tbody>
              {results.map(({ model, classic, simple }) => (
                <tr key={model}>
                  <th scope="row">{model}</th>
                  <td>{classic}</td>
                  <td>{simple}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            With the simpler decoder, average precision fell by {(results[0].classic - results[0].simple).toFixed(1)}
            {' '}points for ViTPose-B and {(results[1].classic - results[1].simple).toFixed(1)} for ResNet-50.
          </p>
        </figure>
      </article>
    </section>
  );
}
