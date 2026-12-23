'use strict';
/*jshint asi: true */

var test = require('tap').test
  , transform = require('../lib/transform')

test('\ngiven a file that includes html with header tags and maxHeaderLevel 8', function (t) {
  var content = require('fs').readFileSync(__dirname + '/fixtures/readme-with-html.md', 'utf8');
  var headers = transform(content, 'github.com', 8);

  t.same(
      headers.toc.split('\n')
    , [ '**Table of Contents**  *generated with [DocToc](https://github.com/thlorenz/doctoc)*',
        '',
        '- [Installation](#installation)',
        '- [API](#api)',
        '    - [dockops::Containers(docker) → {Object}](#dockops::Containers)',
        '      - [Parameters:](#parameters)',
        '      - [Returns:](#returns)',
        '    - [dockops::Containers::activePorts(cb)](#dockops::Containers::activePorts)',
        '      - [Parameters:](#parameters-1)',
        '    - [dockops::Containers::clean(id, cb)](#dockops::Containers::clean)',
        '      - [Parameters:](#parameters-2)',
        '- [License](#license)',
        '' ]
    , 'generates correct toc for non html and html headers'
  )

  t.end()
})

test('\ngiven a file that includes html with header tags using default maxHeaderLevel', function (t) {
  var content = require('fs').readFileSync(__dirname + '/fixtures/readme-with-html.md', 'utf8');
  var headers = transform(content);

  t.same(
      headers.toc.split('\n')
    , [ '**Table of Contents**  *generated with [DocToc](https://github.com/thlorenz/doctoc)*',
        '',
        '- [Installation](#installation)',
        '- [API](#api)',
        '    - [dockops::Containers(docker) → {Object}](#dockops::Containers)',
        '    - [dockops::Containers::activePorts(cb)](#dockops::Containers::activePorts)',
        '    - [dockops::Containers::clean(id, cb)](#dockops::Containers::clean)',
        '- [License](#license)',
        '' ]
    , 'generates correct toc for non html and html headers omitting headers larger than maxHeaderLevel'
  )
  t.end()
})

test('\ngiven a file with headers embedded in code', function (t) {
  var content = require('fs').readFileSync(__dirname + '/fixtures/readme-with-code.md', 'utf8');
  var headers = transform(content);

  t.same(
      headers.toc.split('\n')
    , [ '## Table of Contents',
        '',
        '- [Single Backticks](#single-backticks)',
        '- [Multiple Backticks](#multiple-backticks)',
        '- [code tag](#code-tag)',
        '- [pre tag](#pre-tag)',
        '' ]
    , 'generates a correct toc when headers are embedded in code blocks'
  )

  t.end()
})

test('\ngiven a file with benign backticks', function (t) {
  var content = require('fs').readFileSync(__dirname + '/fixtures/readme-benign-backticks.md', 'utf8');
  var headers = transform(content);

  t.same(
      headers.toc.split('\n')
    , [ '**Table of Contents**  *generated with [DocToc](https://github.com/thlorenz/doctoc)*',
        '',
        '- [Hello, world!](#hello-world)',
        '- [Add this header](#add-this-header)',
        '- [And also this one](#and-also-this-one)',
        '' ]
    , 'generates a correct toc when readme has benign backticks'
  )

  t.end()
})

test('\ngiven html headers whose text contains regular expression characters', function (t) {
  var content = '## First\n\n## Second\n\n<div>\n<h2>Third (beta)</h2>\n</div>\n\n<h2>C++</h2>\n';
  var headers = transform(content);

  t.same(
      headers.toc.split('\n')
    , [ '**Table of Contents**  *generated with [DocToc](https://github.com/thlorenz/doctoc)*',
        '',
        '- [First](#first)',
        '- [Second](#second)',
        '- [Third (beta)](#third-beta)',
        '- [C++](#c)',
        '' ]
    , 'treats the header text literally and keeps the document order'
  )
  t.end()
})
