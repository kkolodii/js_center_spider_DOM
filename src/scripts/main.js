'use strict';

const wall = document.querySelector('div');
const spider = document.querySelector('img');

const spiderPositionLeft = (wall.clientWidth - spider.clientWidth) / 2;
const spiderPositionTop = (wall.clientHeight - spider.clientHeight) / 2;

spider.style.left = spiderPositionLeft + 'px';
spider.style.top = spiderPositionTop + 'px';
